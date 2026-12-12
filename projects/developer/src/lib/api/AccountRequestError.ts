export class AccountRequestError extends Error {
  readonly status: number;

  readonly code: string | undefined;

  constructor({
    message,
    status,
    code,
  }: {
    message: string;
    status: number;
    code: string | undefined;
  }) {
    super(message);
    this.name = 'AccountRequestError';
    this.status = status;
    this.code = code;
  }
}
