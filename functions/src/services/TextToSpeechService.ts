
import textToSpeech from '@google-cloud/text-to-speech';
import { google } from '@google-cloud/text-to-speech/build/protos/protos';
// https://cloud.google.com/text-to-speech/docs/voices

const client = new textToSpeech.TextToSpeechClient();
class TextToSpeechService {
  static async getAudio(text: string, locale: 'en' | 'ar') {
    const request: google.cloud.texttospeech.v1.ISynthesizeSpeechRequest = {
      input: {
        text,
      },
      voice: {
        languageCode: locale === 'en' ? "en-GB" : "ar-XA",
        name: locale === 'en' ? "en-GB-Standard-B" : "ar-XA-Standard-C",
        ssmlGender: "MALE",
      },
      audioConfig: {
        audioEncoding: "MP3",
        speakingRate: 0.9
      },
    }

    const [response] = await client.synthesizeSpeech(request);
    return response;
  }
}

export default TextToSpeechService;