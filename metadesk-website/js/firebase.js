// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { getStorage }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";


// Firebase config
const firebaseConfig = {

apiKey: "AIzaSyBKdZn26BNNGdwpCFRZuUtYl_hzasIg1HA",
authDomain: "worklytics-6d2e5.firebaseapp.com",
projectId: "worklytics-6d2e5",
storageBucket: "worklytics-6d2e5.firebasestorage.app",
messagingSenderId: "292973223856",
appId: "1:292973223856:web:db816ca9e1ed906ed00075",
measurementId: "G-32ZYVM0T2M"

};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Export services
export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);