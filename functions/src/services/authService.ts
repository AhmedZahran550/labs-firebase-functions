
import { admin } from "../firebase";

class AuthService {
  auth(uid: string) {
    const additionalClaims = {
      user: true,
      teacherId: 'string'
    };
    return admin.auth().createCustomToken(uid, additionalClaims);
  }
}

const authService = new AuthService();
export default authService;
