// Bullet POS 2.25.0: sin proyecto por defecto. Un equipo sin activar no se conecta a ningún
// negocio: se activa siempre con el enlace (o el código) que le da el proveedor.
window.FIREBASE_CONFIG = {};

window.POS_CONFIG = {
  cafeId: "bullet-coffee"
};

// Solo para los equipos que ya trabajaban con esta configuración sin activación (antes de la
// 2.25.0): la usan si tienen una sesión guardada o eligieron «Usar el negocio de esta
// instalación». Un equipo nuevo nunca la usa (ver index.html, encabezado).
window.FIREBASE_CONFIG_LEGACY = {
  apiKey: "AIzaSyBcU5cuWmfBE14f4tpiyIOsQoKr_NQzQqQ",
  authDomain: "bulletcoffeshop.firebaseapp.com",
  projectId: "bulletcoffeshop",
  storageBucket: "bulletcoffeshop.firebasestorage.app",
  messagingSenderId: "258914216930",
  appId: "1:258914216930:web:3cbf83bb274bd4757627bb"
};
window.POS_CONFIG_LEGACY = { cafeId: "bullet-coffee" };
