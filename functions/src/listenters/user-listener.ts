import { FieldValue } from "firebase-admin/firestore";
import { functions, logger } from "../firebase";
import groupsService from "../services/groups-service";
import { User } from "../services/users-service";

exports.onCreateUser = functions.firestore
  .document("users/{userId}")
  .onCreate(async (snapshot) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    if (user.inGroups && user.inGroups.length > 0) {
      user.inGroups.forEach((groupId) => {
        const usersId = FieldValue.arrayUnion(snapshot.id) as any as string[];
        groupsService.update(groupId, {
          users: usersId
        });
      });
    }
  });

exports.onDeleteUser = functions.firestore
  .document("users/{userId}")
  .onDelete(async (snapshot) => {
    const step = snapshot.data() as User;
    step.id = snapshot.id;

    if (step) {
      logger.log("adding new voice");
    } else {
      logger.warn("adding new voice, no step");
    }
  });
