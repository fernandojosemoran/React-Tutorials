type ArrayActionType<T> = { type: 'ADD' | 'GET_ALL'; payload: T[] };

type StringActionType = {
  type: 'DELETE' | 'SEARCH' | 'GET_BY_ID';
  payload: string;
};

type GenericActionType<T> = { type: 'UPDATE'; payload: T };

export type GenericAction<T> =
  | ArrayActionType<T>
  | StringActionType
  | GenericActionType<T>;

export type GenericInitialState<T> = {
  all: T[];
  searched: T[];
  updated: T | undefined;
  deleted: T | undefined;
  getById: T | undefined;
};
