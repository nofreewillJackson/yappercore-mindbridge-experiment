-- Enable RLS (Row Level Security) for all tables
-- This ensures users can only access their own documents

-- Documents table
CREATE TABLE documents (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL, -- Path in Supabase Storage
    file_size BIGINT NOT NULL, -- Size in bytes
    mime_type VARCHAR(100) NOT NULL,
    file_extension VARCHAR(10),
    
    -- Organization
    folder_id UUID REFERENCES folders(id) ON DELETE SET NULL,
    tags TEXT[], -- Array of tags for categorization
    
    -- Metadata
    is_favorite BOOLEAN DEFAULT FALSE,
    is_archived BOOLEAN DEFAULT FALSE,
    version INTEGER DEFAULT 1,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Folders table for organization
CREATE TABLE folders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    parent_folder_id UUID REFERENCES folders(id) ON DELETE CASCADE,
    color VARCHAR(7) DEFAULT '#3B82F6', -- Hex color for folder
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Prevent circular references
    CONSTRAINT no_self_reference CHECK (id != parent_folder_id)
);

-- Document shares table (for sharing documents with other users)
CREATE TABLE document_shares (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE NOT NULL,
    shared_by_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    shared_with_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    permission_level VARCHAR(20) CHECK (permission_level IN ('read', 'write', 'admin')) DEFAULT 'read',
    expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Prevent sharing with self
    CONSTRAINT no_self_share CHECK (shared_by_user_id != shared_with_user_id),
    -- Unique constraint to prevent duplicate shares
    UNIQUE(document_id, shared_with_user_id)
);

-- Document versions table (for version control)
CREATE TABLE document_versions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE NOT NULL,
    version_number INTEGER NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    change_description TEXT,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Unique constraint for version numbers per document
    UNIQUE(document_id, version_number)
);

-- Recent documents view for quick access
CREATE TABLE recent_documents (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE NOT NULL,
    accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Unique constraint to prevent duplicates
    UNIQUE(user_id, document_id)
);

-- Indexes for better performance
CREATE INDEX idx_documents_user_id ON documents(user_id);
CREATE INDEX idx_documents_folder_id ON documents(folder_id);
CREATE INDEX idx_documents_created_at ON documents(created_at DESC);
CREATE INDEX idx_documents_title ON documents(title);
CREATE INDEX idx_documents_tags ON documents USING GIN(tags);
CREATE INDEX idx_documents_mime_type ON documents(mime_type);

CREATE INDEX idx_folders_user_id ON folders(user_id);
CREATE INDEX idx_folders_parent_folder_id ON folders(parent_folder_id);

CREATE INDEX idx_document_shares_document_id ON document_shares(document_id);
CREATE INDEX idx_document_shares_shared_with_user_id ON document_shares(shared_with_user_id);

CREATE INDEX idx_document_versions_document_id ON document_versions(document_id);
CREATE INDEX idx_recent_documents_user_id ON recent_documents(user_id);
CREATE INDEX idx_recent_documents_accessed_at ON recent_documents(accessed_at DESC);

-- Row Level Security (RLS) Policies
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE recent_documents ENABLE ROW LEVEL SECURITY;

-- Documents policies
CREATE POLICY "Users can view their own documents" ON documents
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view shared documents" ON documents
    FOR SELECT USING (
        id IN (
            SELECT document_id FROM document_shares 
            WHERE shared_with_user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert their own documents" ON documents
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own documents" ON documents
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents" ON documents
    FOR DELETE USING (auth.uid() = user_id);

-- Folders policies
CREATE POLICY "Users can manage their own folders" ON folders
    FOR ALL USING (auth.uid() = user_id);

-- Document shares policies
CREATE POLICY "Users can view shares for their documents" ON document_shares
    FOR SELECT USING (
        auth.uid() = shared_by_user_id OR 
        auth.uid() = shared_with_user_id
    );

CREATE POLICY "Users can manage shares for their documents" ON document_shares
    FOR ALL USING (auth.uid() = shared_by_user_id);

-- Document versions policies
CREATE POLICY "Users can view versions of their documents" ON document_versions
    FOR SELECT USING (
        document_id IN (
            SELECT id FROM documents WHERE user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create versions of their documents" ON document_versions
    FOR INSERT WITH CHECK (
        document_id IN (
            SELECT id FROM documents WHERE user_id = auth.uid()
        )
    );

-- Recent documents policies
CREATE POLICY "Users can manage their recent documents" ON recent_documents
    FOR ALL USING (auth.uid() = user_id);

-- Functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for automatic timestamp updates
CREATE TRIGGER update_documents_updated_at
    BEFORE UPDATE ON documents
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_folders_updated_at
    BEFORE UPDATE ON folders
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to update recent documents
CREATE OR REPLACE FUNCTION update_recent_documents()
RETURNS TRIGGER AS $$
BEGIN
    -- Update or insert recent document access
    INSERT INTO recent_documents (user_id, document_id, accessed_at)
    VALUES (NEW.user_id, NEW.id, NOW())
    ON CONFLICT (user_id, document_id)
    DO UPDATE SET accessed_at = NOW();
    
    -- Keep only the 50 most recent documents per user
    DELETE FROM recent_documents
    WHERE user_id = NEW.user_id
    AND id NOT IN (
        SELECT id FROM recent_documents
        WHERE user_id = NEW.user_id
        ORDER BY accessed_at DESC
        LIMIT 50
    );
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update recent documents when a document is accessed
CREATE TRIGGER update_recent_documents_trigger
    AFTER UPDATE OF last_accessed_at ON documents
    FOR EACH ROW
    EXECUTE FUNCTION update_recent_documents();