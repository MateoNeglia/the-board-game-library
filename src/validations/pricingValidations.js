import { helpers, required as requiredEN } from "@vuelidate/validators";
import { minLengthES, maxLengthES } from "./generalValidations.js";


export const required = helpers.withMessage("Este campo es requerido.", requiredEN);

export const positivePrice = helpers.withMessage(
  "El precio debe ser un número mayor o igual a 0.",
  value => {
    if (value === null || value === undefined || value === "") return false;
    return !isNaN(value) && Number(value) >= 0;
  }
);

export const validBillingPeriod = helpers.withMessage(
  "El periodo de facturación debe ser 'month' o 'year'.",
  value => ["month", "year"].includes(value)
);

export const nonEmptyFeature = helpers.withMessage(
  "Cada característica debe tener al menos 3 caracteres.",
  value => {
    if (!value) return false;
    return value.trim().length >= 3;
  }
);

export function createPricingValidations(form) {
  return {
    title: {
      required,
      minLength: minLengthES(3),
      maxLength: maxLengthES(60),
    },

    price: {
      required,
      positivePrice,
    },

    billingPeriod: {
      required,
      validBillingPeriod,
    },

    description: {
      maxLength: maxLengthES(800),
    },
    
  };
}

export function editPricingValidations(form) {
  return {
    title: {
      required,
      minLength: minLengthES(3),
      maxLength: maxLengthES(60),
    },

    price: {
      required,
      positivePrice,
    },

    billingPeriod: {
      required,
      validBillingPeriod,
    },

    description: {
      maxLength: maxLengthES(800),
    },
 
  };
}