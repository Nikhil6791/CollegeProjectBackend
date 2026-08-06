export class BadRequest extends Error {
  constructor(message, errors = []) {
    super(message);
    this.status = 400;
    this.errors = errors;
  }
}

export class NotFound extends Error {
  constructor(message) {
    super(message);
    this.status = 404;
    this.errors = [];
  }
}

export class Unauthorized extends Error {
  constructor(message) {
    super(message);
    this.status = 401;
    this.errors = [];
  }
}
