// STEP 2: set up the connection to the database (boilerplate)
//
//   1. import initializeApp from "firebase/app"
//   2. import getFirestore from "firebase/firestore"
//   3. import firebaseConfig from "./firebaseConfig"
//   4. const app = initializeApp(firebaseConfig);
//   5. export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore"
import { firebaseConfig } from "./firebaseConfig"

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);


