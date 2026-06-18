import { Todo, TodoPriority } from './todo';

/**
 * Filter types for todo lists
 */
export enum FilterType {
  ALL = 'all',
  ACTIVE = 'active',
  COMPLETED = 'completed',
}

/**
 * Sort options for todos
 */
export enum SortBy {
  CREATED_DATE = 'createdDate',
  UPDATED_DATE = 'updatedDate',
  TITLE = 'title',
  PRIORITY = 'priority',
}

/**
 * Sort direction
 */
export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc',
}

/**
 * Complete filter and sort configuration
 */
export interface TodoFilterOptions {
  filter: FilterType;
  sortBy: SortBy;
  sortDirection: SortDirection;
  searchQuery?: string;
  priority?: TodoPriority;
}

/**
 * Filter function type
 */
export type TodoFilterFunction = (todo: Todo) => boolean;

/**
 * Sort comparison function type
 */
export type TodoSortFunction = (a: Todo, b: Todo) => number;