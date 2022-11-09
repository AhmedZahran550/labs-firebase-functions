import { functions, firestore, logger } from "./firebase";

exports.onUserCreate = functions.auth.user().onCreate(async (user) => {
    logger.log(JSON.stringify(user));
//   const dbUser = await firestore.collection('users').doc(user.uid).get();
//   if(!dbUser.exists) {
//     const newUser = {
//         id: user.uid,

//     }
//     await firestore.collection('users').doc(user.uid).set(newUser);
//   }
});
exports.onUserDelete = functions.auth.user().onDelete((user) => {
    return firestore.collection('users').doc(user.uid).delete();
});