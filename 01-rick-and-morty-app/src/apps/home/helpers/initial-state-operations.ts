type GenericParams = {
  all: { id: number }[];
  payload: { id: number };
};

export function deleteAction<T>({ all, payload }: GenericParams): {
  deleted: T;
  all: T[];
} {
  const values: T[] = [];
  let deleted: T = {} as T;

  for (const val of all) {
    console.log({ deleted, values });
    if (val.id === payload.id) {
      deleted = val as T;
      continue;
    }

    values.push(val as T);
  }

  return {
    deleted,
    all: values,
  };
}

export function updateAction<T>({ all, payload }: GenericParams): {
  updated: T | undefined;
  all: T[];
} {
  const values: T[] = [];
  let updated = undefined as T | undefined;

  for (const val of all) {
    if (val.id === payload.id) {
      updated = val as T;
      values.push(payload as T);
      continue;
    }

    values.push(val as T);
  }

  return {
    updated,
    all: values,
  };
}
