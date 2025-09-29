import { useContext } from 'react';

import type { FormState, ValidationRule } from '../../shared/types/formValidations';
import useForm, { type UseFormReturn } from '../../shared/hooks/useForm';

import authContext from '../providers/authProvider/auth.context';

type SignInFormFields = 'username' | 'password' | 'email';

const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

const validationRules: Record<SignInFormFields, ValidationRule[]> = {
  username: usernameValidations,
  email: emailValidations,
  password: passwordValidations,
};

const signInInitialState: FormState<SignInFormFields> = {
  data: {
    username: {
      error: '',
      isDirty: false,
      isPristine: true,
      isTouch: false,
      name: 'username',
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
  },
};

interface UseSignInForm extends UseFormReturn<SignInFormFields> {
  authenticateUser: () => void;
  isAuthenticated: { error: string | undefined; state: boolean };
}

const useSignInForm = (): UseSignInForm => {
  const { validateIfUserIsValid, isAuthenticated } = useContext(authContext);

  const signInForm = useForm({
    validations: validationRules,
    initialState: signInInitialState,
  });

  const { email, password, username } = signInForm.state.data;

  const authenticateUser = (): void =>
    validateIfUserIsValid(username.value, email.value, password.value);

  return {
    ...signInForm,
    authenticateUser,
    isAuthenticated,
  };
};

export default useSignInForm;
