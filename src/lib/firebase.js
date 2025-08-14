import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyC1b68wO5hkeV1WV2W7M-Hp9NqL5hD3Qhc",
  authDomain: "alwarqa-company-website.firebaseapp.com",
  projectId: "alwarqa-company-website",
  storageBucket: "alwarqa-company-website.firebasestorage.app",
  messagingSenderId: "1039961372933",
  appId: "1:1039961372933:web:ffe9095677751e05649f6c",
  measurementId: "G-WE9SFH3DPM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
