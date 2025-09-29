export type LocationResponse<T> = {
  info: Info;
  results: T;
  error: string | null;
};

export type Info = {
  count: number;
  pages: number;
  next: string;
  prev: null;
};

export type Location = {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: Date;
};
