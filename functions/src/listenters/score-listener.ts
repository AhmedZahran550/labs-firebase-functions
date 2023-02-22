import { admin, functions, logger } from "../firebase";
import coursesService from "../services/courses-service";
import { Score } from "../services/scoresService";

exports.onUpdateScore = functions.firestore
  .document("scores/{scoreId}")
  .onUpdate(async (change, context) => {
    try {
      const newScore = change.after.data() as Score;
      const currentScore = change.before.data() as Score;

      if (
        newScore.exercise?.closeMode === "finish" &&
        newScore.exercise?.closeMode !== currentScore.exercise.closeMode
      ) {
        await coursesService.update(newScore.course.id, {
          completedUsersIds: admin.firestore.FieldValue.arrayUnion(newScore.user.id) as unknown as string[]
        });
      }
    } catch (error) {
      logger.error(error);
    }
    return null;
  });
