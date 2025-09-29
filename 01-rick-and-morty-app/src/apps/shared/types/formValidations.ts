// eslint-disable-next-line no-unused-vars
export type ValidatorFn = (value: string) => boolean;
export type ValidationRule = { validate: ValidatorFn; message: string };

export type FormState<F extends string> = {
  data: Record<F, FieldStatus<F>>;
};

export type UseFormParams<F extends string> = {
  validations: Record<F, ValidationRule[]>;
  initialState: FormState<F>;
};

export type FieldStatus<F extends string> = {
  name: F;
  error: string;
  isTouch: boolean;
  isPristine: boolean;
  isDirty: boolean;
  value: string;
};
