import { Experiment, Step } from "../models/experiment";
import storageService from "./storageService";
import TextToSpeechService from "./TextToSpeechService";

async function createStepsAudio(experiment: Experiment) {
  experiment.steps.forEach(async (step) => {
    createStepAudio(step);
  });
}

async function createStepAudio(step: Step) {
  createAudio(step.id, step.summaryAr, "ar");
  createAudio(step.id, step.summaryEn, "en");

  if (step?.modes?.test?.summaryAr) {
    createAudio(step.id, step?.modes?.test.summaryAr, "ar");
  }
  if (step?.modes?.test?.summaryEn) {
    createAudio(step.id, step?.modes?.test.summaryEn, "en");
  }
}
async function updateStepAudio(before: Step, after: Step) {
  if(before.summaryAr !== after.summaryAr){
    createAudio(after.id, after.summaryAr, "ar");
  }
  if(before.summaryEn !== after.summaryEn){
    createAudio(after.id, after.summaryEn, "en");
  }

  if(after.modes?.test) {
    const beforeTestMode = before.modes?.test;
    const afterTestMode = after.modes?.test;

    if(afterTestMode?.summaryAr && beforeTestMode?.summaryAr !== afterTestMode?.summaryAr){
      createAudio(after.id, afterTestMode?.summaryAr, "ar", 'test');
    }
    if(afterTestMode.summaryEn && beforeTestMode?.summaryEn !== afterTestMode.summaryEn){
      createAudio(after.id, afterTestMode?.summaryEn, "en", 'test');
    }
  }
  
}

async function createAudio(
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

async function deleteStepAudio(step: Step) {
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
    
  }
}

const experimentService = {
  createStepsAudio,
  createStepAudio,
  deleteStepAudio,
  updateStepAudio,
};

export default experimentService;
