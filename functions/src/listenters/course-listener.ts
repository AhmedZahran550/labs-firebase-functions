import { functions } from "../firebase";
import coursesService from "../services/courses-service";
import nortificationsService from "../services/notification-service";
import { User } from "../services/users-service";

exports.onDeleteCourse = functions.firestore
  .document("courses/{courseId}")
  .onDelete(async (snapshot, context) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    coursesService.deleteCourseUsers(courseId).then(() => {
      coursesService.deleteCollection(`/courses/${courseId}/users`);
    });
    coursesService.deleteCollection(`/courses/${courseId}/labs`);
  });

exports.onCreateCourseUser = functions.firestore
  .document("courses/{courseId}/users/{userId}")
  .onCreate(async (snapshot, context) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    const userId = context.params.userId;
    nortificationsService.add({
      user: {
        id: userId,
      },
      action: "ASSIGN_COURSE",
      status: "new",
      metadata: {
        document: {
          collection: "courses",
          id: courseId,
        },
      }
    });
  });

// exports.onDeleteCourseUser = functions.firestore
//   .document("courses/{courseId}/users/{userId}")
//   .onDelete(async (snapshot, context) => {
//     const user = snapshot.data() as User;
//     user.id = snapshot.id;
//     const courseId = context.params.courseId;
//     usersService.deleteCourse(user.id, {id: courseId})
//   });
