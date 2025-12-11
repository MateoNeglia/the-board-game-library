import { required, minLength, maxLength, numeric, minValue } from "@vuelidate/validators";
import { minLengthES, maxLengthES } from './generalValidations.js';

export const gameValidations = {
  name: { required, minLength: minLengthES(3) },
  description: { maxLength: maxLengthES(500) },
  player_count: { required, maxLength: maxLengthES(20) },
  duration: { required, maxLength: maxLengthES(20) },
  cover: {}
};
