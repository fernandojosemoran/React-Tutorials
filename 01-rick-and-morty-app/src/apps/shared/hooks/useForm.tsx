/* eslint-disable security/detect-object-injection */
import { useActionState, useReducer, useState } from 'react';
import type { FormState, UseFormParams } from '../types/formValidations';

export interface UseFormReturn<F extends string> {
  state: FormState<F>;
  generalError: string;
  isPending: boolean;
  isComplete: boolean;
  // eslint-disable-next-line no-unused-vars
  action: (payload: FormData) => void;
  // eslint-disable-next-line no-unused-vars
  switchIsTouch: (field: F) => void;
  // eslint-disable-next-line no-unused-vars
  updateField: (field: F, value: string) => void;
}

function useForm<F extends string>({
  validations,
  initialState,
}: UseFormParams<F>): UseFormReturn<F> {
  const [generalError] = useState<string>('');

  const updateField = (field: F, value: string): void => {
    const formData = new FormData();
    Object.entries(state.data).forEach(([key, fieldState]) => {
      const typedFieldState = fieldState as { value: string };
      formData.append(key, key === field ? value : typedFieldState.value);
    });

    action(formData);
  };

  const isTouchReducer = (
    state: FormState<F> = initialState,
    action: { type: F }
  ): FormState<F> => {
    return {
      ...state,
      data: {
        ...state.data,
        [action.type]: {
          ...state.data[action.type],
          isTouch: true,
        },
      },
    };
  };

  const [, isTouchDispatch] = useReducer(isTouchReducer, initialState);

  const validateField = (field: F, value: string): string => {
    const rules = validations[field] ?? [];
    for (const rule of rules) {
      if (!rule.validate(value ?? '')) return rule.message;
    }
    return '';
  };

  const handlerFormData = (
    previousState: FormState<F>,
    formData: FormData
  ): FormState<F> => {
    const values = Object.fromEntries(formData.entries()) as Partial<Record<F, string>>;
    const newState: FormState<F> = { ...previousState, data: { ...previousState.data } };

    (Object.keys(newState.data) as F[]).forEach((field) => {
      const raw = values[field];
      const value = raw != null ? String(raw) : newState.data[field].value;
      const error = validateField(field, value);

      newState.data[field] = {
        ...newState.data[field],
        value,
        error,
        isPristine: false,
        isDirty: true,
        isTouch: true,
      };
    });

    return newState;
  };

  const [state, action, isPending] = useActionState(handlerFormData, initialState);

  return {
    state,
    generalError,
    isPending,
    action,
    updateField,
    switchIsTouch: (field) => isTouchDispatch({ type: field }),
    isComplete: Object.values(state.data).every(
      (f) =>
        (f as { error: string; isPristine: boolean }).error.length === 0 &&
        !(f as { error: string; isPristine: boolean }).isPristine
    ),
  };
}

export default useForm;
