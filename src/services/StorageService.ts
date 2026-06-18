import { SerializedTodo, isSerializedTodo } from '@/types/todo';
import { StorageError } from '@/types/errors';

/**
 * Storage service interface for persistence
 */
export interface IStorageService {
  getTodos(): SerializedTodo[];
  saveTodos(todos: SerializedTodo[]): void;
  clear(): void;
}

/**
 * LocalStorage implementation of storage service
 */
export class LocalStorageService implements IStorageService {
  private readonly STORAGE_KEY = 'typescript-todo-app';

  /**
   * Get all todos from localStorage
   */
  getTodos(): SerializedTodo[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) {
        return [];
      }

      const parsed: unknown = JSON.parse(data);
      if (!Array.isArray(parsed)) {
        throw new StorageError('Invalid data format in storage');
      }

      // Validate each todo
      const todos = parsed.filter((item): item is SerializedTodo => {
        if (!isSerializedTodo(item)) {
          console.warn('Invalid todo item in storage, skipping:', item);
          return false;
        }
        return true;
      });

      return todos;
    } catch (error) {
      if (error instanceof StorageError) {
        throw error;
      }
      throw new StorageError(`Failed to retrieve todos: ${(error as Error).message}`);
    }
  }

  /**
   * Save todos to localStorage
   */
  saveTodos(todos: SerializedTodo[]): void {
    try {
      const data = JSON.stringify(todos);
      localStorage.setItem(this.STORAGE_KEY, data);
    } catch (error) {
      // Handle quota exceeded error
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        throw new StorageError('Storage quota exceeded. Please delete some todos.');
      }
      throw new StorageError(`Failed to save todos: ${(error as Error).message}`);
    }
  }

  /**
   * Clear all todos from storage
   */
  clear(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (error) {
      throw new StorageError(`Failed to clear storage: ${(error as Error).message}`);
    }
  }
}