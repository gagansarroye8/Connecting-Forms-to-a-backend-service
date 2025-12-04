// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore"; // <-- ADDED MISSING FIREBASE/FIRESTORE IMPORTS

// Your web app's Firebase configuration
// REPLACE THESE VALUES WITH YOUR ACTUAL FIREBASE CONFIG!
const firebaseConfig = {
  apiKey: "AIzaSyBnlEmQoERySdb7kIDfrcl03-q1PVioeQA",
  authDomain: "react-auth-app-e2472.firebaseapp.com",
  projectId: "react-auth-app-e2472",
  storageBucket: "react-auth-app-e2472.firebasestorage.app",
  messagingSenderId: "96991994896",
  appId: "1:96991994896:web:2af318e395d4cc33585695",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
const auth = getAuth(app);
const db = getFirestore(app);

// Auth functions
const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

const signIn = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const logout = () => {
  return signOut(auth);
};

const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Firestore functions
const saveFormData = async (userId, formData) => {
  try {
    const docRef = await addDoc(collection(db, "formSubmissions"), {
      userId,
      ...formData,
      timestamp: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving form data: ", error);
    throw error;
  }
};

const getFormData = async (userId) => {
  try {
    const q = query(
      collection(db, "formSubmissions"),
      where("userId", "==", userId)
    );
    const querySnapshot = await getDocs(q);
    const submissions = [];
    querySnapshot.forEach((doc) => {
      submissions.push({ id: doc.id, ...doc.data() });
    });
    return submissions;
  } catch (error) {
    console.error("Error getting form data: ", error);
    throw error;
  }
};

// Export everything at the end
export {
  auth,
  db,
  signUp,
  signIn,
  logout,
  onAuthChange,
  saveFormData,
  getFormData,
};
