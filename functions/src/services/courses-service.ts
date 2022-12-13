import { DBService } from "./db-service";

export interface Course {
  id: string;
  name: string;
}

class CoursesService extends DBService<Course> {
  constructor() {
    super(COURSES);
  }
}

const COURSES = "courses";
const coursesService = new CoursesService();
export default coursesService;
