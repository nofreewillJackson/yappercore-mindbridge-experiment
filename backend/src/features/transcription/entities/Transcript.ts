export interface Transcript {
    id: string;
    fileName: string;
    transcriptText: string; // changed from text to prevent ambiguity
    creationDate: Date; // D is cap bc Date is js class constructor.
    // named object types(type/interface) are also Capitalized
}

/**
 * Renamed ambiguous member names to reflect the specific nature of what the members do.
 * 
 */