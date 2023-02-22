import { FieldValue } from "firebase-admin/firestore";
import { functions } from "../firebase";
import customersService, { Customer } from "../services/customers-service";

exports.onDelete = functions.firestore
  .document("customers/{customerId}")
  .onDelete(async (snapshot, context) => {
    const user = snapshot.data() as Customer;
    user.id = snapshot.id;
    const customerId = context.params.customerId;
    customersService.deleteCollection(`/customers/${customerId}/labs`);
  });

exports.onAddCustomerLab = functions.firestore
  .document("customers/{customerId}/labs/{labId}")
  .onCreate(async (snapshot, context) => {
    const customer = snapshot.data() as Customer;
    customer.id = context.params.customerId;
    const labId = context.params.labId;
    const labsIds = FieldValue.arrayUnion(labId) as any as string[];
      customersService.update(customer?.id, {
        labsIds
      });
  });

exports.onDeleteCustomerLab = functions.firestore
  .document("customers/{customerId}/labs/{labId}")
  .onDelete(async (snapshot, context) => {
    const customer = snapshot.data() as Customer;
    customer.id = context.params.customerId;
    const labId = context.params.labId;
    const labsIds = FieldValue.arrayRemove(labId) as any as string[];
      customersService.update(customer?.id, {
        labsIds
      });
  });
