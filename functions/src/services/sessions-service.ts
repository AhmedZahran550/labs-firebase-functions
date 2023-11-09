import { Timestamp } from "firebase-admin/firestore";
import { firestore } from "../firebase";
import { DBService } from "./db-service";

export interface Session {
  id: string;
  userAgent: string;
  timestamp: Timestamp;
  expiry: Timestamp;
  signInIp: string;
  customer: {
    id: string;
  },
}

class SessionsService extends DBService<Session> {
  constructor() {
    super(SESSIONS);
  }

}

const SESSIONS = "sessions";
const sessionsService = new SessionsService();
export default sessionsService;
