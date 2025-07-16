import { Text, View, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { styles } from '../../styles/doc.styles';

type Document = {
  id: string;
  title: string;
  content: string;
};

export default function DocumentsScreen() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [docCounter, setDocCounter] = useState(1);

  const createDummyDoc = () => {
    const newDoc: Document = {
      id: docCounter.toString(),
      title: `Untitled Document ${docCounter}`,
      content: '',
    };
    setDocuments(prev => [newDoc, ...prev]);
    setDocCounter(prev => prev + 1);
  };

  const renderTopGrid = () => {
    const topDocs = documents.slice(0, 2);
    return (
      <View style={styles.topGridContainer}>
        {[
          ...topDocs,
          { id: 'create', title: 'Create New Doc', content: '' },
        ].map((doc, index) => (
          <TouchableOpacity
            key={doc.id}
            onPress={() =>
              doc.id === 'create' &&
              createDummyDoc() &&
              console.log('[DOCUMENT] Navigating to Document Screen for Web')
            }
            style={styles.topGridItem}
          >
            <Text style={styles.topGridTitle}>
              {doc.title || `Document ${index + 1}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderDocumentItem = ({ item }: { item: Document }) => (
    <View style={styles.docItem}>
      <Text style={styles.docTitle}>{item.title}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['left', 'right']}>
      <View style={styles.container}>
        <Text style={styles.headerText}>Document Editor for Web</Text>
        {renderTopGrid()}
        <View style={styles.divider} />
        <FlatList
          data={documents}
          keyExtractor={item => item.id}
          renderItem={renderDocumentItem}
          numColumns={5}
          columnWrapperStyle={{
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
          key={'5-cols'} // 👈 static key matches the column count
        />
      </View>
    </SafeAreaView>
  );
}
