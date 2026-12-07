import test from 'node:test';
import assert from 'node:assert/strict';
import { createTask, completeTask, listTasks } from '../src/task-board.js';

const fixedTask = {
  id: 'task-1',
  title: 'Write release notes',
  assignee: 'Shreyansh',
  status: 'open',
  createdAt: '2026-12-07T00:00:00.000Z',
};

test('createTask trims title and uses default task fields', () => {
  const task = createTask({ title: '  Write tests  ' });
  assert.equal(task.title, 'Write tests');
  assert.equal(task.assignee, 'Unassigned');
  assert.equal(task.status, 'open');
  assert.match(task.id, /^[0-9a-f-]{36}$/i);
  assert.doesNotThrow(() => new Date(task.createdAt).toISOString());
});

test('createTask preserves a provided assignee', () => {
  const task = createTask({ title: 'Review pull request', assignee: 'Asha' });
  assert.equal(task.assignee, 'Asha');
});

test('createTask rejects an empty or whitespace-only title', () => {
  assert.throws(() => createTask({ title: '   ' }), {
    message: 'Task title must be a non-empty string',
  });
  assert.throws(() => createTask({ title: '' }), {
    message: 'Task title must be a non-empty string',
  });
});

test('createTask rejects a non-string title', () => {
  assert.throws(() => createTask({ title: 42 }), {
    message: 'Task title must be a non-empty string',
  });
});

test('completeTask returns a new array with the selected task completed', () => {
  const tasks = [fixedTask, { ...fixedTask, id: 'task-2', title: 'Write docs' }];
  const result = completeTask(tasks, 'task-1');
  assert.notStrictEqual(result, tasks);
  assert.equal(result[0].status, 'completed');
  assert.equal(result[1].status, 'open');
  assert.equal(tasks[0].status, 'open');
});

test('completeTask rejects an unknown task ID', () => {
  assert.throws(() => completeTask([fixedTask], 'missing-id'), {
    message: 'Task not found: missing-id',
  });
});

test('listTasks returns copies so callers cannot mutate the source list', () => {
  const tasks = [{ ...fixedTask }];
  const result = listTasks(tasks);
  assert.notStrictEqual(result, tasks);
  assert.notStrictEqual(result[0], tasks[0]);
  result[0].title = 'Changed outside the domain';
  assert.equal(tasks[0].title, 'Write release notes');
});
