import { DBService } from "./db-service";

export interface Customer {
  id: string;
  name: string;
  usersIds?: string[];
  labsIds?: string[];
  test?: string;
  maxConcurrentUsers?: number;
  allowConcurrentLogin?: boolean;
}

class CustomersService extends DBService<Customer> {
  constructor() {
    super(CUSTOMERS);
  }

  // async deleteCourseUsers(courseId: string) {
  //   const users = await firestore
  //     .collection("courses")
  //     .doc(courseId)
  //     .collection("users")
  //     .get();
  //   if (!users.empty && users.docs.length > 0) {
  //     // const promises: any[] = [];
  //     for (const user of users.docs) {
  //       await firestore
  //         .collection("users")
  //         .doc(user.id)
  //         .collection("courses")
  //         .doc(courseId)
  //         .delete();
  //     }
  //   }
  // }
}

const CUSTOMERS = "customers";
const customersService = new CustomersService();
export default customersService;
