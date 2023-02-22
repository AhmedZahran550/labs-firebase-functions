import { admin, functions, logger } from "../firebase";
import coursesService from "../services/courses-service";
import nortificationsService from "../services/notification-service";
import { User } from "../services/users-service";

exports.onDeleteCourse = functions.firestore
  .document("courses/{courseId}")
  .onDelete(async (snapshot, context) => {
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
    logger.log('increamenting totalcount', courseId, userId)
    await coursesService.update(courseId, {
      usersIds: admin.firestore.FieldValue.arrayUnion(userId) as unknown as string[]
    });
    logger.log('sending notification');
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

exports.onDeleteCourseUser = functions.firestore
  .document("courses/{courseId}/users/{userId}")
  .onDelete(async (snapshot, context) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    const userId = context.params.userId;
    await coursesService.update(courseId, {
      usersIds: admin.firestore.FieldValue.arrayRemove(userId) as unknown as string[]
    });
    // usersService.deleteCourse(user.id, {id: courseId})
  });


  // CourseLabs

  exports.onCreateCourseLab = functions.firestore
  .document("courses/{courseId}/labs/{labId}")
  .onCreate(async (snapshot, context) => {
    const user = snapshot.data() as User;
    user.id = snapshot.id;
    const courseId = context.params.courseId;
    const labId = context.params.labId;
    await coursesService.update(courseId, {
      labsIds: admin.firestore.FieldValue.arrayUnion(labId) as unknown as string[]
    });
    logger.log('sending notification');
  });


exports.onDeleteCourseLab = functions.firestore
.document("courses/{courseId}/labs/{labId}")
.onDelete(async (snapshot, context) => {
  const user = snapshot.data() as User;
  user.id = snapshot.id;
  const courseId = context.params.courseId;
  const labId = context.params.labId;
  await coursesService.update(courseId, {
    labsIds: admin.firestore.FieldValue.arrayRemove(labId) as unknown as string[]
  });
});