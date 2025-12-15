import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.login = async function () {
  const nisn = document.getElementById("nisn").value;
  const hasil = document.getElementById("hasil");

  if (!nisn) {
    hasil.innerText = "NISN wajib diisi";
    return;
  }

  const ref = doc(db, "siswa", nisn);
  const snap = await getDoc(ref);

  if (snap.exists()) {
    const d = snap.data();
    hasil.innerHTML = `
      <p><b>Nama:</b> ${d.nama}</p>
      <p><b>Kelas:</b> ${d.kelas}</p>
      <p><b>Nilai:</b> ${d.nilai}</p>
    `;
  } else {
    hasil.innerText = "NISN tidak ditemukan";
  }
};
