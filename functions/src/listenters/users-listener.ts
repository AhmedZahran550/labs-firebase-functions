import { FieldValue } from "firebase-admin/firestore";
import { functions } from "../firebase";
import customersService from "../services/customers-service";
import { User } from "../services/users-service";

exports.onCreateUser = functions.firestore
  .document("users/{userId}")
  .onCreate(async (snapshot) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    if(user.customer?.id) {
      const usersIds = FieldValue.arrayUnion(user?.id) as any as string[];
      customersService.update(user.customer?.id, {
        usersIds
      });
    }
  });

exports.onDeleteUser = functions.firestore
  .document("users/{userId}")
  .onDelete(async (snapshot) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    if(user.customer?.id) {
      const usersIds = FieldValue.arrayRemove(user?.id) as any as string[];
      customersService.update(user.customer?.id, {
        usersIds
      });
    }
  });
