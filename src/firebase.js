// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// dit kopieer je van je firebase console hier in 
// zonder dit kan firebase niet bereikt worden 
const firebaseConfig = {
  apiKey: "AIzaSyD-Fz5b3wG1MSw0-0C0LYHjENOnsR_q68o",
  authDomain: "opdracht1-iot-react-app.firebaseapp.com",
  projectId: "opdracht1-iot-react-app",
  storageBucket: "opdracht1-iot-react-app.firebasestorage.app",
  messagingSenderId: "880484311919",
  appId: "1:880484311919:web:c9fb8c1ef8523cf8ab3e9a",
  measurementId: "G-MMFZNX1ZFL",
  databaseURL: "https://opdracht1-iot-react-app-default-rtdb.europe-west1.firebasedatabase.app/"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
// Get a reference to the database service
export const database = getDatabase(app);