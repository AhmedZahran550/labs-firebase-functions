import { firestore } from "../firebase";

export interface Score {

}

async function add(score: Score) {
    await firestore.collection('scores').add(score);
}

export default {add};