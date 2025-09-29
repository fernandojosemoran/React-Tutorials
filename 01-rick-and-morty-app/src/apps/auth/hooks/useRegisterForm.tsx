import useForm, { type UseFormReturn } from '../../shared/hooks/useForm';

import type { FormState, ValidationRule } from '../../shared/types/formValidations';

type RegisterFormFields = 'username' | 'password' | 'lastName' | 'phoneNumber' | 'email';

const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex: RegExp = /^\+?\d{7,15}$/;

const usernameValidations: ValidationRule[] = [
  { validate: (v) => v.trim().length > 0, message: 'Usuario es requerido.' },
  {
    validate: (v) => v.trim().length >= 3,
    message: 'Usuario debe tener al menos 3 caracteres.',
  },
  {
    validate: (v) => v.trim().length <= 30,
    message: 'Usuario no debe superar 30 caracteres.',
  },
];

const lastNameValidations: ValidationRule[] = [
  { validate: (v) => v.trim().length > 0, message: 'Apellido es requerido.' },
  {
    validate: (v) => v.trim().length >= 2,
    message: 'Apellido debe tener al menos 2 caracteres.',
  },
];

const emailValidations: ValidationRule[] = [
  { validate: (v) => v.trim().length > 0, message: 'Correo electronico es requerido.' },
  { validate: (v) => emailRegex.test(v), message: 'Correo electronico no es valido.' },
];

const passwordValidations: ValidationRule[] = [
  { validate: (v) => v.trim().length > 0, message: 'Contrasena es requerida.' },
  {
    validate: (v) => v.length >= 8,
    message: 'Contrasena debe tener al menos 8 caracteres.',
  },
  {
    validate: (v) => v.length <= 30,
    message: 'Contrasena debe tener menos de 30 caracteres.',
  },
];

const phoneNumberValidations: ValidationRule[] = [
  { validate: (v) => v.trim().length > 0, message: 'Numero telefonico es requerido.' },
  { validate: (v) => phoneRegex.test(v), message: 'Numero telefonico no es valido.' },
];

const validationRules: Record<RegisterFormFields, ValidationRule[]> = {
  username: usernameValidations,
  lastName: lastNameValidations,
  email: emailValidations,
  password: passwordValidations,
  phoneNumber: phoneNumberValidations,
};

const registerInitialState: FormState<RegisterFormFields> = {
  data: {
    username: {
      error: '',
      isDirty: false,
      isPristine: true,
      isTouch: false,
      name: 'username',
      value: '',
    },
    lastName: {
      error: '',
      isDirty: false,
      isPristine: true,
      isTouch: false,
      name: 'lastName',
      value: '',
    },
    email: {
      error: '',
      isDirty: false,
      isPristine: true,
      isTouch: false,
      name: 'email',
      value: '',
    },
    password: {
      error: '',
      isDirty: false,
      isPristine: true,
      isTouch: false,
      name: 'password',
      value: '',
    },
    phoneNumber: {
      error: '',
      isDirty: false,
      isPristine: true,
      isTouch: false,
      name: 'phoneNumber',
      value: '',
    },
  },
};

const useRegisterForm = (): UseFormReturn<RegisterFormFields> => {
  const registerForm = useForm({
    validations: validationRules,
    initialState: registerInitialState,
  });

  return { ...registerForm };
};

export default useRegisterForm;
