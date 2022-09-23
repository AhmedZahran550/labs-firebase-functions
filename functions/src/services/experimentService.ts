import { logger } from "firebase-functions/v1";
import { Experiment, Step } from "../models/experiment";
import storageService from "./storageService";
import TextToSpeechService from "./TextToSpeechService";

async function createStepsAudio(experiment: Experiment) {
  experiment.steps.forEach(async (step) => {
    createStepAudio(step);
  });
}

async function createStepAudio(step: Step) {
  const arResponse = await TextToSpeechService.getAudio(step.summaryAr, "ar");
  const enResponse = await TextToSpeechService.getAudio(step.summaryEn, "en");
  const enFilePath = `audio/steps/${step.id}-en.mp3`;
  const arFilePath = `audio/steps/${step.id}-ar.mp3`;


  const narration: Step["narration"] = {
    enUrl: `https://firebasestorage.googleapis.com/v0/b/siminds.appspot.com/o/audio%2Fsteps%2F${step.id}-en.mp3?alt=media`,
    arUrl: `https://firebasestorage.googleapis.com/v0/b/siminds.appspot.com/o/audio%2Fsteps%2F${step.id}-ar.mp3?alt=media`,
  }
  if(!step.narration || JSON.stringify(step.narration) !== JSON.stringify(narration)) {
    logger.warn('narrations not matching generated audio');
  }
  
  if (arResponse?.audioContent) {
    logger.log('arFilePath', arFilePath)
    storageService.uploadFromBase64(arFilePath, arResponse.audioContent);
  }
  if (enResponse?.audioContent) {
    logger.log('enFilePath', enFilePath)
    storageService.uploadFromBase64(enFilePath, enResponse.audioContent);
  }
}

async function deleteStepAudio(step: Step) {

  const enFilePath = `audio/steps/${step.id}-en.mp3`;
  const arFilePath = `audio/steps/${step.id}-ar.mp3`;
  storageService.delete(enFilePath);
  storageService.delete(arFilePath);
}

const experimentService = {
  createStepsAudio,
  createStepAudio,
  deleteStepAudio,
};


export default experimentService;

