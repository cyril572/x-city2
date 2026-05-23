

import { initializeApp }
from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";

import {

  getAuth,

  createUserWithEmailAndPassword,

  signInWithEmailAndPassword

}
from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";


// FIREBASE CONFIG

const firebaseConfig = {

  apiKey: "AIzaSyAjPnE3Km8yo_57t6kpUc7Jj9TtXqeBKew",
  authDomain: "website-53417.firebaseapp.com",
  projectId: "website-53417",
  storageBucket: "website-53417.firebasestorage.app",
  messagingSenderId: "1049856174962",
  appId: "1:1049856174962:web:1817fdba2bbbae9c6a8beb",
  measurementId: "G-QFJHJHLHC4"
};


// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


// ELEMENTS

const email =
document.getElementById("email");

const password =
document.getElementById("password");

const signupBtn =
document.getElementById("signupBtn");

const loginBtn =
document.getElementById("loginBtn");

const message =
document.getElementById("message");


// CREATE ACCOUNT

signupBtn.addEventListener(
  "click",

  async () => {

    if(
      email.value === "" ||
      password.value === ""
    ){

      message.innerText =
      "Please fill all fields";

      return;

    }

    try{

      await createUserWithEmailAndPassword(

        auth,

        email.value,

        password.value

      );

      message.innerText =
      "Account Created Successfully";

      setTimeout(() => {

        window.location.href =
        "profile.html";

      }, 1000);

    }catch(error){

      message.innerText =
      error.message;

    }

  }
);


// LOGIN

loginBtn.addEventListener(
  "click",

  async () => {

    if(
      email.value === "" ||
      password.value === ""
    ){

      message.innerText =
      "Please fill all fields";

      return;

    }

    try{

      await signInWithEmailAndPassword(

        auth,

        email.value,

        password.value

      );

      message.innerText =
      "Login Successful";

      setTimeout(() => {

        window.location.href =
        "dashboard.html";

      }, 1000);

    }catch(error){

      message.innerText =
      error.message;

    }

  }
);