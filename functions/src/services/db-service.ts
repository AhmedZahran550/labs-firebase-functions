/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable require-jsdoc */
import { CollectionReference, DocumentData, Timestamp, UpdateData } from "firebase-admin/firestore";
import {admin, firestore} from "../firebase";

export type DataCollection<T> = FirebaseFirestore.CollectionReference<T>;

export interface Filter {
  field: string;
  value: any;
  operation?: admin.firestore.WhereFilterOp;
}
export interface QueryOptions {
  filters: Filter[];
}
export class DBService<T> {
  collection: DataCollection<T>;

  constructor(readonly collectionName: string) {
    this.collection = admin.firestore()
        .collection(collectionName) as DataCollection<T>;
  }

  getSubCollection<S>(id: string, collectionName: string) {
    return this.collection
    .doc(id)
    .collection(collectionName) as DataCollection<S>;
  }

  getById(id: string) {
    return this.collection.doc(id).get();
  }

  getAll(options?: QueryOptions) {
    const coll = this.buildCollection(options) ?? this.collection;
    return coll.get();
  }

  update(id: string, doc: Partial<T>) {
    return this.collection.doc(id).update(doc as UpdateData<T>);
  }

  getNewId() {
    return this.collection.doc().id;
  }

  create(doc: Omit<T, "id">) {
    return this.collection.doc().create(doc as T);
  }

  async add(doc: Omit<T, "id">) {
    const  newDoc = {...doc};
    (newDoc as any).timestamp = this.getTimeStamp();
    await this.create(newDoc);
  }
  set(id: string, doc: T) {
    return this.collection.doc(id).set(doc);
  }
  delete(id: string) {
    return this.collection.doc(id).delete();
  }

  getTimeStamp() {
    return admin.firestore.FieldValue.serverTimestamp();
  }
  getFieldValue() {
    return admin.firestore.FieldValue;
  }

  async deleteCollection(collectionPath: string, batchSize = 100) {
    const collectionRef = firestore.collection(collectionPath);
    const query = collectionRef.orderBy("__name__").limit(batchSize);

    return new Promise((resolve, reject) => {
      this.deleteQueryBatch(query, resolve).catch(reject);
    });
  }

  private async deleteQueryBatch(query: any, resolve: any) {
    const snapshot = await query.get();

    const batchSize = snapshot.size;
    if (batchSize === 0) {
      // When there are no documents left, we are done
      resolve();
      return;
    }

    // Delete documents in a batch
    const batch = firestore.batch();
    snapshot.docs.forEach((doc: any) => {
      batch.delete(doc.ref);
    });
    await batch.commit();

    // Recurse on the next process tick, to avoid
    // exploding the stack.
    process.nextTick(() => {
      this.deleteQueryBatch(query, resolve);
    });
  }

  toTimestamp(date: Date) {
    return Timestamp.fromDate(date);
  }

  fromMillisToTimestamp(milliseconds: number) {
    return Timestamp.fromMillis(milliseconds);
  }

  private buildCollection(options?: QueryOptions) {
    if (!options || !options.filters || options.filters.length === 0)
      return this.collection;
    let coll;
    for (let index = 0; index < options.filters.length; index++) {
      const filter = options.filters[index];
      coll = this.collection.where(
        filter.field,
        filter.operation ?? '==',
        filter.value,
      );
    }
    return coll;
  }
}
