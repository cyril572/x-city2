import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// ================= FIREBASE CONFIG =================
const firebaseConfig = {
        apiKey: "AIzaSyAjPnE3Km8yo_57t6kpUc7Jj9TtXqeBKew",
  authDomain: "website-53417.firebaseapp.com",
  projectId: "website-53417",
  storageBucket: "website-53417.firebasestorage.app",
  messagingSenderId: "1049856174962",
  appId: "1:1049856174962:web:1817fdba2bbbae9c6a8beb",
  measurementId: "G-QFJHJHLHC4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================= ELEMENTS =================
const profileImage = document.getElementById("profileImage");
const preview = document.getElementById("preview");
const username = document.getElementById("username");
const phone = document.getElementById("phone");
const saveBtn = document.getElementById("saveBtn");
const message = document.getElementById("message");

// ================= IMAGE PREVIEW =================
profileImage.addEventListener("change", (e) => {
  const file = e.target.files[0];

  if (file) {
    preview.src = URL.createObjectURL(file);
  }
});

// ================= SAVE PROFILE =================
saveBtn.addEventListener("click", async () => {

  const user = auth.currentUser;

  if (!user) {
    message.innerText = "User not logged in";
    return;
  }

  if (!username.value) {
    message.innerText = "Username required";
    return;
  }

  try {

    saveBtn.disabled = true;
    saveBtn.innerText = "Saving...";

    let imageUrl = "";

    const file = profileImage.files[0];

    // ================= CLOUDINARY UPLOAD =================
    if (file) {

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "emmanuel"); // your preset

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dtdvur5lw/image/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      if (!data.secure_url) {
        throw new Error("Image upload failed");
      }

      imageUrl = data.secure_url;
    }

    // ================= SAVE TO FIRESTORE =================
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      username: username.value.trim(),
      phone: phone.value.trim(),
      email: user.email,

      image: imageUrl,   // 🔥 IMPORTANT for dashboard
      app: "x-city",

      createdAt: new Date()
    });

    message.innerText = "Profile saved successfully 🚀";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } catch (err) {
    console.log(err);
    message.innerText = err.message;

    saveBtn.disabled = false;
    saveBtn.innerText = "Save Profile";
  }

});