import {
  beforeUserSignedIn,
  BlockingOptions,
  HttpsError,
  AuthUserRecord,
  AuthBlockingEvent,
} from "firebase-functions/v2/identity";
import sessionsService from "./services/sessions-service";
import customersService from "./services/customers-service";
import { Timestamp } from "firebase-admin/firestore";

exports.authEvents = require("./auth-events");
exports.courseEvents = require("./listenters/course-listener");
exports.stepEvents = require("./listenters/step-listener");
exports.scoreEvents = require("./listenters/score-listener");
exports.usersEvents = require("./listenters/users-listener");
exports.customersEvents = require("./listenters/customers-listener");

const opts: BlockingOptions = {
  region: "europe-west4",
};
export const beforeSignedin = beforeUserSignedIn(opts, async (event) => {
  await postLogin(event);
  return {
    sessionClaims: {
      signInIp: event.ipAddress,
      userAgent: event.userAgent,
    },
  };
});

async function postLogin(event: AuthBlockingEvent) {
  const user = event.data;
  const sixtyMinutesAgo = new Date(new Date().getTime() - 60 * 60000);
  const sixtyMinutesAfter = new Date().getTime() + 60 * 60000;
  const custId = user.customClaims?.profile.customer.id;
  const [customerSessions, customerDoc] = await Promise.all([
    sessionsService.getAll({
      filters: [
        {
          field: "customer.id",
          value: custId,
        },
        {
          field: "timestamp",
          operation: ">",
          value: sixtyMinutesAgo,
        },
      ],
    }),
    customersService.getById(custId),
  ]);
  const customer = customerDoc.data();
  if (customerSessions && customerSessions.docs.length > 0 && !customer?.allowConcurrentLogin) {
    const userSession = customerSessions.docs.find(
      (doc) => doc.id === user.uid
    );
    if (
      userSession?.exists &&
      event.ipAddress !== userSession.data().signInIp
    ) {
      throw new HttpsError(
        "permission-denied",
        "Simultaneous logins are not allowed.",
        "Simultaneous logins are not allowed."
      );
    }
  }
  if (
    customer &&
    customer.maxConcurrentUsers &&
    customer.maxConcurrentUsers > 0 &&
    customerSessions &&
    customerSessions.docs.length > customer.maxConcurrentUsers
  ) {
    throw new HttpsError(
      "permission-denied",
      "Max number of concurrent users has been reached, please contact your administrator.",
      "Max number of concurrent users has been reached, please contact your administrator."
    );
  }
  const expiry = sessionsService.fromMillisToTimestamp(sixtyMinutesAfter);
  await sessionsService.set(user.uid, {
    id: user.uid,
    signInIp: event.ipAddress,
    userAgent: event.userAgent,
    expiry,
    customer: {
      id: custId,
    },
    timestamp: Timestamp.now(),
  });
}
