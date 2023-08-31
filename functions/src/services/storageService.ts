import { storage } from "../firebase";

const bucket = storage.bucket("siminds.appspot.com");

class StorageService {
  async uploadFromBase64(filePath: string, base64Text: string | Uint8Array) {
    const file = bucket.file(filePath);
    const fileBuffer = Buffer.from(base64Text as string, "base64");
    await file.save(fileBuffer, {
      resumable: false,
      metadata: {
        contentType: "audio/mpeg",
      },
    });
    // console.log(file.)
    return file;
  }
  async delete(filePath: string) {
    const file = bucket.file(filePath);
    return file.delete();
  }
}
const storageService = new StorageService();
export default storageService;
