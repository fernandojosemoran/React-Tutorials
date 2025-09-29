export enum Persistence {
  // eslint-disable-next-line no-unused-vars
  TEMPORAL = 'temporal',
  // eslint-disable-next-line no-unused-vars
  PERMANENT = 'permanent',
}

export default class CacheError extends Error {
  public readonly name: string = 'cache-error';

  public constructor(
    public readonly message: string,
    // eslint-disable-next-line no-unused-vars
    public readonly target?: string,
    // eslint-disable-next-line no-unused-vars
    public persistence: Persistence = Persistence.TEMPORAL
  ) {
    super(message);
  }
}
