export default class ConflictException extends Error {
  status: number = 409;

  constructor(message: string) {
    super(message);
  }
}
