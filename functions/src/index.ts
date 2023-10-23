import {
  // beforeUserCreated,
  beforeUserSignedIn,
  BlockingOptions,
  HttpsError,
  AuthUserRecord,
  AuthBlockingEvent,
} from "firebase-functions/v2/identity";
import { functions, logger } from "./firebase";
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
  //   if (event.data.email === "maly.egp@gmail.com") {
  //     await postLogin(event);
  //   }
  await postLogin(event);
  return {
    sessionClaims: {
      signInIpAddress: event.ipAddress,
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
  if (
    customer &&
    customer.maxConcurrentUsers &&
    customer.maxConcurrentUsers > 0 &&
    customerSessions &&
    customerSessions.docs.length > customer.maxConcurrentUsers
  ) {
    throw new HttpsError("permission-denied", "Rate limit exceeded.");
  }
  const expiry = sessionsService.fromMillisToTimestamp(sixtyMinutesAfter);
  await sessionsService.set(user.uid, {
    id: user.uid,
    signInIp: event.ipAddress,
    agent: event.userAgent,
    expiry,
    customer: {
      id: custId,
    },
    timestamp: Timestamp.now(),
  });
}
