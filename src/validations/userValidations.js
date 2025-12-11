import { helpers, required, minLength, maxLength, email as emailRule } from '@vuelidate/validators';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { minLengthES, maxLengthES } from './generalValidations.js';

export const atLeastTwoLetters = helpers.withMessage(
  "Debe contener al menos dos letras",
  (value) => {
    if (!value) return false;
    const letters = value.match(/[A-Za-z]/g);
    return letters && letters.length >= 2;
  }
);

export const maxImageSize = helpers.withMessage(
  "El archivo debe ser menor a 2MB",
  (file) => {
    if (!file) return true;
    return file.size <= 2 * 1024 * 1024;
  }
);

export const isImage = helpers.withMessage(
  "El archivo debe ser una imagen.",
  (file) => {
    if (!file) return true;
    return file.type.startsWith("image/");
  }
);

export const uniqueEmail = helpers.withMessage(
  "El correo electrónico ya está en uso.",
  helpers.withAsync(async (value) => {
    if (!value) return true; 

    const db = getFirestore();
    const q = query(
      collection(db, "users"),
      where("email", "==", value)
    );

    const snap = await getDocs(q);
    return snap.empty; 
  })
);

export const usernameRules = {  
  minLength: minLengthES(3),
  maxLength: maxLengthES(15),
  atLeastTwoLetters
};

export const avatarRules = {
  maxImageSize,
  isImage
};

export function createUserValidations(form) {
  return {
    username: usernameRules,
    email: {
      required,
      email: emailRule,
      uniqueEmail
    },
    password: { required, minLength: minLengthES(6) },
    passwordConfirm: { required, sameAsPassword: helpers.withMessage("Las contraseñas deben coincidir.", val => val === form.password) },
    role: { required },
    photoURL: avatarRules
  };
}


export function editUserValidations(form) {
  return {
    username: usernameRules,
    email: {
      required,
      email: emailRule      
    },
    role: { required },
    newAvatar: avatarRules
  };
}

export function profileEditValidations() {
  return {
    username: usernameRules,
    photoURL: avatarRules  
  };
}
