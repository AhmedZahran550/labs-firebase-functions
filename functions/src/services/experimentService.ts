import { constants } from "../constants";
import { Experiment, Step } from "../models/experiment";
import { DBService } from "./db-service";
import storageService from "./storageService";
import TextToSpeechService from "./TextToSpeechService";

const EXPERIMENTS = "experiments";
class ExperimentService extends DBService<Experiment> {
  constructor() {
    super(EXPERIMENTS);
  }

  async getSteps(experimentId: string) {
    return this.getSubCollection<Step>(experimentId, "steps")
      .orderBy("order", "asc")
      .get();
  }

  async updateStep(experimentId: string, step: Step) {
    if (!step?.id) {
      throw Error("invalid step");
    }
    return this.getSubCollection<Step>(experimentId, "steps")
      .doc(step.id)
      .update(step);
  }

  async createStepAudio(doc: FirebaseFirestore.QueryDocumentSnapshot<Step>) {
    const step: Step = doc.data();
    const summaryAr = step.summary?.text?.ar;
    const summaryEn = step.summary?.text?.en;
    const testSummaryAr = step?.modes?.test?.summary?.text?.ar;
    const testSummaryEn = step?.modes?.test?.summary?.text?.en;
    const respAr = await this.createAudio(step.id, summaryAr, "ar");
    const respEn = await this.createAudio(step.id, summaryEn, "en");

    const narration = {
      enUrl: respEn?.publicUrl()!,
      arUrl: respAr?.publicUrl()!,
    };

    const testNarration: Step["narration"] = {};

    if (testSummaryAr) {
      const resp = await this.createAudio(step.id, testSummaryAr, "ar");
      testNarration.arUrl = resp?.publicUrl();
    }
    if (testSummaryEn) {
      const resp = await this.createAudio(step.id, testSummaryEn, "en");
      testNarration.enUrl = resp?.publicUrl();
    }
    let updatedStep: Partial<Step> = {
      narration,
    };

    if (Object.keys(testNarration).length > 0) {
      updatedStep.modes = {
        ...step.modes,
        test: {
          ...step.modes?.test,
          narration: testNarration!,
        },
      };
    }
    await doc.ref.update(updatedStep);
  }

  async createAudio(id: string, text: string, locale: "ar" | "en", mode = "") {
    const response = await TextToSpeechService.getAudio(text, locale);
    const filePath = `audio/steps/${id}${mode}-${locale}.mp3`;
    if (response?.audioContent) {
      const uploadedFile = await storageService.uploadFromBase64(
        filePath,
        response.audioContent
      );
      return uploadedFile;
    }
    return null;
  }

  async deleteStepAudio(step: Step) {
    try {
      const enFilePath = `audio/steps/${step.id}-en.mp3`;
      const arFilePath = `audio/steps/${step.id}-ar.mp3`;
      const enTestFilePath = `audio/steps/${step.id}test-en.mp3`;
      const arTestFilePath = `audio/steps/${step.id}test-ar.mp3`;
      storageService.delete(enFilePath);
      storageService.delete(arFilePath);
      storageService.delete(enTestFilePath);
      storageService.delete(arTestFilePath);
    } catch (error) {
      console.error(error);
    }
  }
}

const experimentService = new ExperimentService();
export default experimentService;
