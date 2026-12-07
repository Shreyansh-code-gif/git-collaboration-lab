import { randomUUID } from 'node:crypto';

const DEFAULT_ASSIGNEE = 'Unassigned';

/** Create a new, open task with a generated ID and ISO creation timestamp. */
export function createTask({ title, assignee = DEFAULT_ASSIGNEE } = {}) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Task title must be a non-empty string');
  }

  const normalizedAssignee =
    typeof assignee === 'string' && assignee.trim().length > 0
      ? assignee.trim()
      : DEFAULT_ASSIGNEE;

  return {
    id: randomUUID(),
    title: title.trim(),
    assignee: normalizedAssignee,
    status: 'open',
    createdAt: new Date().toISOString(),
  };
}

/** Return a new task array with the matching task marked completed. */
export function completeTask(tasks, taskId) {
  const taskExists = tasks.some((task) => task.id === taskId);
  if (!taskExists) {
    throw new Error(`Task not found: ${taskId}`);
  }

  return tasks.map((task) =>
    task.id === taskId ? { ...task, status: 'completed' } : { ...task },
  );
}

/** Return defensive copies so callers cannot mutate the source collection. */
export function listTasks(tasks) {
  return tasks.map((task) => ({ ...task }));
}
