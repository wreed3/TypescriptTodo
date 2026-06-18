/**
 * Priority levels for todos
 */
export enum TodoPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

/**
 * Core Todo interface
 */
export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TodoPriority;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

/**
 * Data required to create a new todo
 */
export interface CreateTodoInput {
  title: string;
  description?: string;
  priority?: TodoPriority;
}

/**
 * Data that can be updated in a todo
 */
export interface UpdateTodoInput {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: TodoPriority;
}

/**
 * Serialized todo format for storage
 */
export interface SerializedTodo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TodoPriority;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

/**
 * Type guard to check if an object is a valid SerializedTodo
 */
export function isSerializedTodo(obj: unknown): obj is SerializedTodo {
  if (typeof obj !== 'object' || obj === null) {
    return false;
  }

  const todo = obj as Record<string, unknown>;

  return (
    typeof todo.id === 'string' &&
    typeof todo.title === 'string' &&
    typeof todo.completed === 'boolean' &&
    Object.values(TodoPriority).includes(todo.priority as TodoPriority) &&
    typeof todo.createdAt === 'string' &&
    typeof todo.updatedAt === 'string' &&
    (todo.description === undefined || typeof todo.description === 'string') &&
    (todo.completedAt === undefined || typeof todo.completedAt === 'string')
  );
}

/**
 * Convert a SerializedTodo to a Todo
 */
export function deserializeTodo(serialized: SerializedTodo): Todo {
  return {
    ...serialized,
    createdAt: new Date(serialized.createdAt),
    updatedAt: new Date(serialized.updatedAt),
    completedAt: serialized.completedAt ? new Date(serialized.completedAt) : undefined,
  };
}

/**
 * Convert a Todo to a SerializedTodo
 */
export function serializeTodo(todo: Todo): SerializedTodo {
  return {
    ...todo,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
    completedAt: todo.completedAt?.toISOString(),
  };
}