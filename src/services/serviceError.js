// Єдиний тип помилки сервісного шару: UI показує message, не знаючи про джерело даних.
export class ServiceError extends Error {
  constructor(message, status = null) {
    super(message);
    this.name = 'ServiceError';
    this.status = status;
  }
}
