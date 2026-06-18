/**
 * Base error class for application errors
 */
export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Error thrown when a todo is not found
 */
export class TodoNotFoundError extends AppError {
  constructor(id: string) {
    super(`Todo with id "${id}" not found`, 'TODO_NOT_FOUND');
    this.name = 'TodoNotFoundError';
    Object.setPrototypeOf(this, TodoNotFoundError.prototype);
  }
}

/**
 * Error thrown when validation fails
 */
export class ValidationError extends AppError {
  constructor(
    message: string,
    public readonly field?: string
  ) {
    super(message, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

/**
 * Error thrown when storage operations fail
 */
export class StorageError extends AppError {
  constructor(message: string) {
    super(message, 'STORAGE_ERROR');
    this.name = 'StorageError';
    Object.setPrototypeOf(this, StorageError.prototype);
  }
}