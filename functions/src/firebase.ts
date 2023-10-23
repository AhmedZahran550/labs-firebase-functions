import * as baseFunctions from "firebase-functions";
import * as admin from "firebase-admin";

const app = admin.initializeApp({
  projectId: 'siminds',
});
export {admin};

export const functions = baseFunctions.region('europe-west1');
// export const config = baseFunctions.config();
export const firestore = admin.firestore(app);
export const storage = admin.storage(app);
export const logger = baseFunctions.logger;
