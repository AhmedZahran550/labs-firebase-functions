import { firestore } from "../firebase";
import { DBService } from "./db-service";

export interface User {
  id: string;
  inGroups: string[];
  courses: string[];
  customer: {
    id: string;
  }
  test?: string;
}

class UsersService extends DBService<User> {
  constructor() {
    super(USERS);
  }

  addCourse(userId: string, course: { id: string }) {
    return firestore
      .collection("users")
      .doc(userId)
      .collection("courses")
      .doc(course.id)
      .set(course);
  }
  deleteCourse(userId: string, course: { id: string }) {
    return firestore
      .collection("users")
      .doc(userId)
      .collection("courses")
      .doc(course.id)
      .delete();
  }
}

const USERS = "users";
const usersService = new UsersService();
export default usersService;
