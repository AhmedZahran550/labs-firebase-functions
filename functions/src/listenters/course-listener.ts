import { functions } from "../firebase";
import coursesService from "../services/courses-service";
import usersService, { User } from "../services/users-service";

exports.onDeleteCourse = functions.firestore
  .document("courses/{courseId}")
  .onDelete(async (snapshot, context) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    coursesService.deleteCollection(`/courses/${courseId}/users`);
    coursesService.deleteCollection(`/courses/${courseId}/labs`);
  });

exports.onCreateCourseUser = functions.firestore
  .document("courses/{courseId}/users/{userId}")
  .onCreate(async (snapshot, context ) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    const courseDoc = await coursesService.getById(courseId);
    const newCourse = courseDoc.exists ? courseDoc.data() : {id: courseId};
    await usersService.addCourse(user.id, newCourse as any);
  });

exports.onDeleteCourseUser = functions.firestore
  .document("courses/{courseId}/users/{userId}")
  .onDelete(async (snapshot, context) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    usersService.deleteCourse(user.id, {id: courseId})
  });
