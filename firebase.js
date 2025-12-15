import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCs1HvCQR6ZWk9iu1wDT9GwZUp_4FT2c7A",
  authDomain: "cek-nilai-siswa.firebaseapp.com",
  projectId: "cek-nilai-siswa"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
