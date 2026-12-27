// Подключение Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } 
  from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCHUmbjAAmQ760EtpW_cswP8RiKyNjk2kg",
  authDomain: "sportstroy12.firebaseapp.com",
  projectId: "sportstroy12",
  storageBucket: "sportstroy12.firebasestorage.app",
  messagingSenderId: "809134142306",
  appId: "1:809134142306:web:280f65fed1e37d2882b23b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Функция: сохранить заявку в БД
export async function saveApplication(data) {
  try {
    const docRef = await addDoc(collection(db, "applications"), {
      name: data.name,
      phone: data.phone,
      message: data.message,
      date: new Date().toISOString(),
      status: "new"
    });
    console.log("Заявка сохранена с ID:", docRef.id);
    return true;
  } catch (error) {
    console.error("Ошибка:", error);
    return false;
  }
}

// Функция: получить все заявки (для админки)
export async function getApplications() {
  const snapshot = await getDocs(collection(db, "applications"));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}