import { firestore } from "../firebase";
import { DBService } from "./db-service";

export interface Course {
  id: string;
  name: string;
  usersStatus?: {
    completedCount?: number;
    totalCount: number;
  }
  usersIds?: string[];
  labsIds?: string[];
  completedUsersIds?: string[];
}

class CoursesService extends DBService<Course> {
  constructor() {
    super(COURSES);
  }

  async deleteCourseUsers(courseId: string) {
    const users = await firestore
      .collection("courses")
      .doc(courseId)
      .collection("users")
      .get();
    if (!users.empty && users.docs.length > 0) {
      // const promises: any[] = [];
      for (const user of users.docs) {
        await firestore
          .collection("users")
          .doc(user.id)
          .collection("courses")
          .doc(courseId)
          .delete();
      }
    }
  }
}

const COURSES = "courses";
const coursesService = new CoursesService();
export default coursesService;
