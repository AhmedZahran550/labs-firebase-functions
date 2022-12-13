import { functions, logger } from "./firebase";
import { Step } from "./models/experiment";
import experimentService from "./services/experimentService";

exports.addStepListener = functions.firestore
  .document("experiments/{docId}/steps/{stepId}")
  .onCreate(async (snapshot) => {
    const step = snapshot.data() as Step;
    step.id = snapshot.id;

    if (step) {
      logger.log("adding new voice");
      return experimentService.createStepAudio(step);
    } else {
        logger.warn("adding new voice, no step");
    }
  });

exports.updateStepListener = functions.firestore
  .document("experiments/{docId}/steps/{stepId}")
  .onUpdate((change, context) => {
    try {
        const newStep = change.after.data() as Step;
    const previousStep = change.before.data() as Step;

    if (
      newStep.summaryAr !== previousStep.summaryAr ||
      newStep.summaryEn !== previousStep.summaryEn
    ) {
      logger.log("updating voice");
      return experimentService.createStepAudio(newStep);
    } else {
      logger.log("messages are the same, no change required");
    }
    } catch (error) {
        logger.error(error);
    }
    return null;
  });

exports.deleteStepListener = functions.firestore
  .document("experiments/{docId}/steps/{stepId}")
  .onDelete(async (snapshot) => {
    const step = snapshot.data() as Step;
    step.id = snapshot.id;
    if (step) {
        logger.log("deleting voice");
      experimentService.deleteStepAudio(step);
    }
  });


  exports.authEvents = require('./auth-events');
  exports.courseEvents = require('./listenters/course-listener');