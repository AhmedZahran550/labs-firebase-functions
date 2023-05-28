import { constants } from "../constants";
import { Experiment, Step } from "../models/experiment";
import { DBService } from "./db-service";
import storageService from "./storageService";
import TextToSpeechService from "./TextToSpeechService";

const EXPERIMENTS = 'experiments';
class ExperimentService extends DBService<Experiment> {
  constructor() {
    super(EXPERIMENTS);
  }

  async getSteps(experimentId: string) {
    return this.getSubCollection<Step>(experimentId, 'steps').get();
  }

  async updateStep(experimentId: string, step: Step) {
    if(!step?.id) {
      throw Error('invalid step');
    }
    return this.getSubCollection<Step>(experimentId, 'steps').doc(step.id).update(step);
  }

  async createStepAudio(experimentId: string, step: Step) {
    this.createAudio(step.id, step.summaryAr, "ar");
    this.createAudio(step.id, step.summaryEn, "en");
  
    if (step?.modes?.test?.summaryAr) {
      this.createAudio(step.id, step?.modes?.test.summaryAr, "ar");
    }
    if (step?.modes?.test?.summaryEn) {
      this.createAudio(step.id, step?.modes?.test.summaryEn, "en");
    }
    this.updateNarration(experimentId, step);
  }
  
  async updateNarration(expId: string, step: Step) {
    const stepRef = this.getSubCollection<Step>(expId, 'steps').doc(step.id);

    if(!step.narration || Object.keys(step.narration).length === 0) {
      await stepRef.update({
        narration: {
          enUrl: `${constants}/${step.id}-en.mp3?alt=media`,
          arUrl: `${constants}/${step.id}-ar.mp3?alt=media`,
        }
      });
    }
    
  }
  
  async updateStepAudio(experimentId: string, before: Step, after: Step) {
    if (before.summaryAr !== after.summaryAr) {
      this.createAudio(after.id, after.summaryAr, "ar");
    }
    if (before.summaryEn !== after.summaryEn) {
      this.createAudio(after.id, after.summaryEn, "en");
    }

    if(!after.narration || Object.keys(after.narration).length === 0) {
      this.updateNarration(experimentId, after);
    }
  
    if (after.modes?.test) {
      const beforeTestMode = before.modes?.test;
      const afterTestMode = after.modes?.test;
  
      if (
        afterTestMode?.summaryAr &&
        beforeTestMode?.summaryAr !== afterTestMode?.summaryAr
      ) {
        this.createAudio(after.id, afterTestMode?.summaryAr, "ar", "test");
      }
      if (
        afterTestMode.summaryEn &&
        beforeTestMode?.summaryEn !== afterTestMode.summaryEn
      ) {
        this.createAudio(after.id, afterTestMode?.summaryEn, "en", "test");
      }
    }
  }
  
  async createAudio(
    id: string,
    text: string,
    locale: "ar" | "en",
    mode = ""
  ) {
    const response = await TextToSpeechService.getAudio(text, locale);
    const filePath = `audio/steps/${id}${mode}-${locale}.mp3`;
    if (response?.audioContent) {
      storageService.uploadFromBase64(filePath, response.audioContent);
    }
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
    } catch (error) {}
  }
}

const experimentService = new ExperimentService();
export default experimentService;
