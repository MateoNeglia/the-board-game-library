import { helpers, minLength, maxLength } from "@vuelidate/validators";

export function minLengthES(length) {
  return helpers.withMessage(
    `Debe contener al menos ${length} caracteres.`,
    minLength(length)
  );
}

export function maxLengthES(length) {
  return helpers.withMessage(
    `Debe contener como máximo ${length} caracteres.`,
    maxLength(length)
  );
}