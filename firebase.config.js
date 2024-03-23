// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
import { getAuth } from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyD8QvnWhTfY_UAGfDg06HIQd_FS0-A8Nfw",
  authDomain: "global-fare.firebaseapp.com",
  projectId: "global-fare",
  storageBucket: "global-fare.appspot.com",
  messagingSenderId: "760400142451",
  appId: "1:760400142451:web:0c7490a57a8f252b278a06"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;