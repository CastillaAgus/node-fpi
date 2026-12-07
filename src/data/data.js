
import 'dotenv/config';
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: process.env.apiKey,
    authDomain: process.env.authDomain,
    projectId: "back-node-e1007",
    storageBucket: process.env.storageBucket,
    messagingSenderId: "404458061555",
    appId: process.env.appId
};


const app = initializeApp(firebaseConfig);


const db = getFirestore(app);

export { db };