/** Base class for application errors that map to an HTTP status code. */
export class AppError extends Error {
  constructor(public message: string, public statusCode: number) {
    super(message);

    // Report the subclass name (e.g. "NotFoundError") instead of "Error" in logs and stack traces.
    this.name = this.constructor.name;

    // Extending built-ins like Error breaks the prototype chain when TypeScript compiles to ES5,
    // so `err instanceof NotFoundError` would be false without this.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/** 404: the requested resource does not exist. */
export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404);
  }
}

/** 400: the request input failed validation. */
export class ValidationError extends AppError {
  constructor(message: string = 'Invalid input') {
    super(message, 400);
  }
}

/** 401: the caller is not authenticated. */
export class UnauthorisedError extends AppError {
  constructor(message: string = 'Unauthorised') {
    super(message, 401);
  }
}

/** 403: the caller is authenticated but not allowed to do this. */
export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super(message, 403);
  }
}
