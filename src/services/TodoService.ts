import {
  Todo,
  CreateTodoInput,
  UpdateTodoInput,
  TodoPriority,
  serializeTodo,
  deserializeTodo,
} from '@/types/todo';
import { FilterType, SortBy, SortDirection, TodoFilterOptions } from '@/types/filter';
import { TodoNotFoundError } from '@/types/errors';
import { validateCreateTodoInput, validateUpdateTodoInput } from '@/utils/validation';
import { filterAndSortTodos } from '@/utils/sorting';
import { IStorageService } from './StorageService';

/**
 * Core service for managing todos
 */
export class TodoService {
  private todos: Map<string, Todo> = new Map();

  constructor(private storage: IStorageService) {
    this.loadTodos();
  }

  /**
   * Load todos from storage
   */
  private loadTodos(): void {
    const serializedTodos = this.storage.getTodos();
    this.todos = new Map(
      serializedTodos.map((serialized) => {
        const todo = deserializeTodo(serialized);
        return [todo.id, todo];
      })
    );
  }

  /**
   * Save todos to storage
   */
  private saveTodos(): void {
    const serializedTodos = Array.from(this.todos.values()).map(serializeTodo);
    this.storage.saveTodos(serializedTodos);
  }

  /**
   * Generate a unique ID for a todo
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Create a new todo
   */
  create(input: CreateTodoInput): Todo {
    validateCreateTodoInput(input);

    const now = new Date();
    const todo: Todo = {
      id: this.generateId(),
      title: input.title.trim(),
      description: input.description?.trim(),
      completed: false,
      priority: input.priority ?? TodoPriority.MEDIUM,
      createdAt: now,
      updatedAt: now,
    };

    this.todos.set(todo.id, todo);
    this.saveTodos();

    return todo;
  }

  /**
   * Get a todo by ID
   */
  getById(id: string): Todo {
    const todo = this.todos.get(id);
    if (!todo) {
      throw new TodoNotFoundError(id);
    }
    return todo;
  }

  /**
   * Get all todos with optional filtering and sorting
   */
  getAll(options?: Partial<TodoFilterOptions>): Todo[] {
    const todos = Array.from(this.todos.values());

    if (!options) {
      return todos;
    }

    const {
      filter = FilterType.ALL,
      sortBy = SortBy.CREATED_DATE,
      sortDirection = SortDirection.DESC,
      searchQuery,
      priority,
    } = options;

    return filterAndSortTodos(todos, filter, sortBy, sortDirection, searchQuery, priority);
  }

  /**
   * Update a todo
   */
  update(id: string, input: UpdateTodoInput): Todo {
    validateUpdateTodoInput(input);

    const todo = this.getById(id);
    const now = new Date();

    const updatedTodo: Todo = {
      ...todo,
      title: input.title !== undefined ? input.title.trim() : todo.title,
      description:
        input.description !== undefined ? input.description?.trim() : todo.description,
      completed: input.completed !== undefined ? input.completed : todo.completed,
      priority: input.priority !== undefined ? input.priority : todo.priority,
      updatedAt: now,
      completedAt:
        input.completed !== undefined
          ? input.completed
            ? now
            : undefined
          : todo.completedAt,
    };

    this.todos.set(id, updatedTodo);
    this.saveTodos();

    return updatedTodo;
  }

  /**
   * Delete a todo
   */
  delete(id: string): void {
    if (!this.todos.has(id)) {
      throw new TodoNotFoundError(id);
    }

    this.todos.delete(id);
    this.saveTodos();
  }

  /**
   * Toggle todo completion status
   */
  toggleComplete(id: string): Todo {
    const todo = this.getById(id);
    return this.update(id, { completed: !todo.completed });
  }

  /**
   * Delete all completed todos
   */
  deleteCompleted(): number {
    const completedIds = Array.from(this.todos.values())
      .filter((todo) => todo.completed)
      .map((todo) => todo.id);

    completedIds.forEach((id) => this.todos.delete(id));
    this.saveTodos();

    return completedIds.length;
  }

  /**
   * Get todo statistics
   */
  getStats(): {
    total: number;
    active: number;
    completed: number;
  } {
    const todos = Array.from(this.todos.values());
    return {
      total: todos.length,
      active: todos.filter((todo) => !todo.completed).length,
      completed: todos.filter((todo) => todo.completed).length,
    };
  }

  /**
   * Clear all todos
   */
  clear(): void {
    this.todos.clear();
    this.storage.clear();
  }
}