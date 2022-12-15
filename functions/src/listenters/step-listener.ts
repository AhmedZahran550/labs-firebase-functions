import { functions, logger } from "../firebase";
import { Step } from "../models/experiment";
import experimentService from "../services/experimentService";

exports.onAddStep = functions.firestore
  .document("experiments/{docId}/steps/{stepId}")
  .onCreate(async (snapshot) => {
    const step = snapshot.data() as Step;
    step.id = snapshot.id;

    if (step) {
      return experimentService.createStepAudio(step);
    } else {
      logger.warn("adding new voice, no step");
    }
  });

exports.onUpdateStep = functions.firestore
  .document("experiments/{docId}/steps/{stepId}")
  .onUpdate((change, context) => {
    try {
      const newStep = change.after.data() as Step;
      const previousStep = change.before.data() as Step;

      return experimentService.updateStepAudio(previousStep, newStep);
    } catch (error) {
      logger.error(error);
    }
    return null;
  });

exports.onDeleteStep = functions.firestore
  .document("experiments/{docId}/steps/{stepId}")
  .onDelete(async (snapshot) => {
    const step = snapshot.data() as Step;
    step.id = snapshot.id;
    if (step) {
      return experimentService.deleteStepAudio(step);
    }
  });
