console.log("Archivo de lógica cargado correctamente.");

import {initializeApp} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js"
import {getAnalytics} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyB_j9aowAM0MtYW3HEM3-kf8YS56EBL-1Y",
    authDomain: "prueba-tp2-login.firebaseapp.com",
    projectId: "prueba-tp2-login",
    storageBucket: "prueba-tp2-login.firebasestorage.app",
    messagingSenderId: "772938061687",
    appId: "1:772938061687:web:6cdb80d7abc5ef2b52b372",
    measurementId: "G-4L2ERM49WB"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

window.toggleMode = function() {
    const actionType = document.getElementById('actionType');
    const mainButton = document.getElementById('mainButton');
    const toggleButton = document.getElementById('toggleButton');

    if (actionType.value === 'login') {
        actionType.value = 'register';
        mainButton.value = 'Crear Cuenta';
        toggleButton.textContent = '¿Ya tienes cuenta? Inicia Sesión aquí.';
        document.title = 'Registro de Usuario';
    } else {
        actionType.value = 'login';
        mainButton.value = 'Iniciar Sesión';
        toggleButton.textContent = '¿No tienes cuenta? Regístrate aquí.';
        document.title = 'Inicio de Sesión';
    }
};

window.handleAuth = function() {
    const actionType = document.getElementById('actionType').value;
    var correo = document.getElementById("exampleInputEmail1").value;
    var contraseña = document.getElementById("exampleInputPassword1").value;

    if (correo === "" || contraseña === ""){
        alert("Por favor, complete todos los campos.");
        return;
    }
    if (actionType === 'login') {
        window.autenticar(correo, contraseña);
    } else {
        window.registrar(correo, contraseña);
    }
};

window.verificar=function(){
    var correo=document.getElementById("exampleInputEmail1").value;
    var contraseña=document.getElementById("exampleInputPassword1").value;

    if (correo==="" || contraseña===""){
        alert("Por favor, complete todos los campos.");
        return false;
    }
    autenticar(correo,contraseña);
    return false;
}

window.autenticar = function(correo,contraseña){
    signInWithEmailAndPassword(auth, correo, contraseña)
    .then((userCredential) => {
        alert("Inicio de sesión exitoso. ¡Bienvenido!");
    })
    .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        let userMessage = "Error en el inicio de sesión. Credenciales no válidas.";
        if (errorCode === 'auth/wrong-password' || errorCode === 'auth/invalid-login-credentials') {
             userMessage = "Contraseña incorrecta o el usuario no existe. Por favor, revisa tus credenciales o regístrate.";
        } else if (errorCode === 'auth/invalid-email') {
             userMessage = "El formato del correo es inválido.";
        }
        alert(`Error: ${userMessage}`);
        console.error("Firebase Error:", errorCode, errorMessage);
    });
};    

window.registrar=function(correo,contraseña){
    createUserWithEmailAndPassword(auth, correo, contraseña)
    .then((userCredential) => {
        const user = userCredential.user;
        alert("Registro de sesión exitoso. ¡Bienvenido!");
    }).catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        if (errorCode === 'auth/email-already-in-use') {
            alert("Este correo ya está registrado. Intentaremos iniciar sesión...");
            autenticar(correo, contraseña); 
            
        } else if (errorCode === 'auth/weak-password') {
            alert("Error: La contraseña debe tener al menos 6 caracteres.");
            
        } else {
            alert("Error en el registro: " + errorMessage);
        }
        console.error("Error de Firebase:", errorCode, errorMessage);
    });
}

window.solicitarRestablecimiento = function() {
    var correo = document.getElementById("exampleInputEmail1").value;

    if (correo === "") {
        alert("Por favor, ingresa tu correo electrónico en el campo antes de solicitar el restablecimiento.");
        return;
    }
    sendPasswordResetEmail(auth, correo)
        .then(() => {
            alert(`Si el correo "${correo}" está registrado, se ha enviado un enlace para restablecer la contraseña. Revisa tu bandeja de entrada y spam.`);
        })
        .catch((error) => {
            const errorCode = error.code;
            if (errorCode === 'auth/user-not-found') {
                 alert("No se encontró ninguna cuenta con ese correo.");
            } else {
                 alert(`Error al solicitar restablecimiento: ${error.message}`);
                 console.error("Error de Restablecimiento:", errorCode, error.message);
            }
        });
};

window.recaptchaValidated = function(token) {
    const mainButton = document.getElementById('mainButton');
    if (token) {
        mainButton.disabled = false;
    }
};

window.recaptchaExpired = function() {
    const mainButton = document.getElementById('mainButton');
    mainButton.disabled = true; // DESHABILITAR el botón
};

document.addEventListener('DOMContentLoaded', () => {
    const mainButton = document.getElementById('mainButton');
    if (mainButton) {
        mainButton.disabled = true;
    }
});