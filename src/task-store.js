import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

function isTaskRecord(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.title === 'string' &&
    value.title.trim().length > 0 &&
    typeof value.assignee === 'string' &&
    typeof value.status === 'string' &&
    ['open', 'completed'].includes(value.status) &&
    typeof value.createdAt === 'string' &&
    !Number.isNaN(Date.parse(value.createdAt))
  );
}

/** Load tasks from JSON. A not-yet-created file represents an empty board. */
export async function loadTasks(filePath) {
  let contents;
  try {
    contents = await readFile(filePath, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }

  let tasks;
  try {
    tasks = JSON.parse(contents);
  } catch (error) {
    throw new Error(`Could not parse task data at ${filePath}: ${error.message}`, {
      cause: error,
    });
  }

  if (!Array.isArray(tasks)) {
    throw new Error(`Task data at ${filePath} must be a JSON array`);
  }

  const invalidIndex = tasks.findIndex((task) => !isTaskRecord(task));
  if (invalidIndex !== -1) {
    throw new Error(`Task data at ${filePath} contains invalid task at index ${invalidIndex}`);
  }

  return tasks;
}

/** Persist a task array as UTF-8 JSON, creating parent directories as needed. */
export async function saveTasks(filePath, tasks) {
  if (!Array.isArray(tasks)) {
    throw new TypeError('Tasks must be an array');
  }

  const invalidIndex = tasks.findIndex((task) => !isTaskRecord(task));
  if (invalidIndex !== -1) {
    throw new Error(`Cannot save invalid task at index ${invalidIndex}`);
  }

  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(tasks, null, 2)}\n`, 'utf8');
}
