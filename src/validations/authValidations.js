import { required, minLength, email, sameAs, helpers } from "@vuelidate/validators";
import { minLengthES } from './generalValidations.js';
export function loginRules(form) {
  return {
    email: { required, email },
    password: { required, minLength: minLengthES(6) },
  };
}

export function registerRules(form) {
  return {
    email: { required, email },
    password: { required, minLength: minLengthES(6) },

    passwordConfirm: {
      required,
      sameAsPassword: helpers.withMessage(
        "Las contraseñas no coinciden.",
        sameAs(form.password) 
      ),
    },
  };
}


export const authValidationMessages = {
  required: "Este campo es obligatorio.",
  email: "El email no es válido.",
  sameAsPassword: "Las contraseñas no coinciden.",
};
