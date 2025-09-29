type HttpStatusCodeNames =
  | 'Ok'
  | 'Created'
  | 'Accepted'
  | 'NoContent'
  | 'MovedPermanently'
  | 'Found'
  | 'BadRequest'
  | 'Unauthorized'
  | 'Forbidden'
  | 'NotFound'
  | 'MethodNotAllowed'
  | 'RequestTimeout'
  | 'Conflict'
  | 'Gone'
  | 'LengthRequired'
  | 'PayloadTooLarge'
  | 'UriTooLong'
  | 'UnsupportedMediaType'
  | 'TooManyRequests'
  | 'InternalServerError'
  | 'NotImplemented'
  | 'BadGateway'
  | 'ServiceUnavailable'
  | 'GatewayTimeout'
  | 'HttpVersionNotSupported';

export default class HttpError extends Error {
  public readonly name: string = 'http-error';
  public constructor(
    public readonly message: string,
    public readonly target?: string,
    public status: HttpStatusCodeNames = 'NotFound'
  ) {
    super(message);
  }
}
