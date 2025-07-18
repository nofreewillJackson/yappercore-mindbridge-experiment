export interface AudioStorePort {
  save(upload: Buffer, filename: string): Promise<string>;  // returns stored path
}
