import { Todo, TodoPriority } from '@/types/todo';
import { FilterType, SortBy, SortDirection, TodoFilterFunction } from '@/types/filter';

/**
 * Priority weight for sorting
 */
const PRIORITY_WEIGHT: Record<TodoPriority, number> = {
  [TodoPriority.HIGH]: 3,
  [TodoPriority.MEDIUM]: 2,
  [TodoPriority.LOW]: 1,
};

/**
 * Create a filter function based on filter type
 */
export function createFilterFunction(filterType: FilterType): TodoFilterFunction {
  switch (filterType) {
    case FilterType.ACTIVE:
      return (todo) => !todo.completed;
    case FilterType.COMPLETED:
      return (todo) => todo.completed;
    case FilterType.ALL:
    default:
      return () => true;
  }
}

/**
 * Create a search filter function
 */
export function createSearchFilter(query: string): TodoFilterFunction {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) {
    return () => true;
  }

  return (todo) => {
    const titleMatch = todo.title.toLowerCase().includes(lowerQuery);
    const descriptionMatch = todo.description?.toLowerCase().includes(lowerQuery) ?? false;
    return titleMatch || descriptionMatch;
  };
}

/**
 * Create a priority filter function
 */
export function createPriorityFilter(priority?: TodoPriority): TodoFilterFunction {
  if (!priority) {
    return () => true;
  }

  return (todo) => todo.priority === priority;
}

/**
 * Sort todos by creation date
 */
function sortByCreatedDate(a: Todo, b: Todo, direction: SortDirection): number {
  const comparison = a.createdAt.getTime() - b.createdAt.getTime();
  return direction === SortDirection.ASC ? comparison : -comparison;
}

/**
 * Sort todos by updated date
 */
function sortByUpdatedDate(a: Todo, b: Todo, direction: SortDirection): number {
  const comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
  return direction === SortDirection.ASC ? comparison : -comparison;
}

/**
 * Sort todos by title
 */
function sortByTitle(a: Todo, b: Todo, direction: SortDirection): number {
  const comparison = a.title.localeCompare(b.title);
  return direction === SortDirection.ASC ? comparison : -comparison;
}

/**
 * Sort todos by priority
 */
function sortByPriority(a: Todo, b: Todo, direction: SortDirection): number {
  const comparison = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
  return direction === SortDirection.ASC ? comparison : -comparison;
}

/**
 * Create a sort function based on sort criteria
 */
export function createSortFunction(sortBy: SortBy, direction: SortDirection) {
  return (a: Todo, b: Todo): number => {
    switch (sortBy) {
      case SortBy.CREATED_DATE:
        return sortByCreatedDate(a, b, direction);
      case SortBy.UPDATED_DATE:
        return sortByUpdatedDate(a, b, direction);
      case SortBy.TITLE:
        return sortByTitle(a, b, direction);
      case SortBy.PRIORITY:
        return sortByPriority(a, b, direction);
      default:
        return 0;
    }
  };
}

/**
 * Apply filters and sorting to a list of todos
 */
export function filterAndSortTodos(
  todos: Todo[],
  filterType: FilterType,
  sortBy: SortBy,
  direction: SortDirection,
  searchQuery?: string,
  priority?: TodoPriority
): Todo[] {
  let filtered = todos;

  // Apply status filter
  const statusFilter = createFilterFunction(filterType);
  filtered = filtered.filter(statusFilter);

  // Apply search filter
  if (searchQuery) {
    const searchFilter = createSearchFilter(searchQuery);
    filtered = filtered.filter(searchFilter);
  }

  // Apply priority filter
  if (priority) {
    const priorityFilter = createPriorityFilter(priority);
    filtered = filtered.filter(priorityFilter);
  }

  // Apply sorting
  const sortFunction = createSortFunction(sortBy, direction);
  return filtered.sort(sortFunction);
}