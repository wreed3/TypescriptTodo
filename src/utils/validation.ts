import { CreateTodoInput, UpdateTodoInput, TodoPriority } from '@/types/todo';
import { ValidationError } from '@/types/errors';

/**
 * Validate todo title
 */
export function validateTitle(title: string): void {
  if (!title || title.trim().length === 0) {
    throw new ValidationError('Title cannot be empty', 'title');
  }

  if (title.length > 200) {
    throw new ValidationError('Title cannot exceed 200 characters', 'title');
  }
}

/**
 * Validate todo description
 */
export function validateDescription(description?: string): void {
  if (description && description.length > 1000) {
    throw new ValidationError('Description cannot exceed 1000 characters', 'description');
  }
}

/**
 * Validate todo priority
 */
export function validatePriority(priority: TodoPriority): void {
  if (!Object.values(TodoPriority).includes(priority)) {
    throw new ValidationError('Invalid priority value', 'priority');
  }
}

/**
 * Validate create todo input
 */
export function validateCreateTodoInput(input: CreateTodoInput): void {
  validateTitle(input.title);
  validateDescription(input.description);

  if (input.priority) {
    validatePriority(input.priority);
  }
}

/**
 * Validate update todo input
 */
export function validateUpdateTodoInput(input: UpdateTodoInput): void {
  if (input.title !== undefined) {
    validateTitle(input.title);
  }

  if (input.description !== undefined) {
    validateDescription(input.description);
  }

  if (input.priority !== undefined) {
    validatePriority(input.priority);
  }
}

/**
 * Sanitize user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}