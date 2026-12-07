import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { loadTasks, saveTasks } from '../src/task-store.js';

const sampleTask = {
  id: 'task-1',
  title: 'Prepare release notes',
  assignee: 'Zoë 工程师',
  status: 'open',
  createdAt: '2026-12-07T00:00:00.000Z',
};

async function withTempDir(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'git-collab-lab-'));
  try {
    await run(directory);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test('saveTasks and loadTasks round-trip Unicode task data', async () => {
  await withTempDir(async (directory) => {
    const filePath = path.join(directory, 'nested', 'tasks.json');
    await saveTasks(filePath, [sampleTask]);
    assert.deepEqual(await loadTasks(filePath), [sampleTask]);
    assert.ok((await readFile(filePath, 'utf8')).endsWith('\n'));
  });
});

test('loadTasks treats a missing file as an empty task list', async () => {
  await withTempDir(async (directory) => {
    assert.deepEqual(await loadTasks(path.join(directory, 'missing.json')), []);
  });
});

test('loadTasks reports malformed JSON without overwriting the file', async () => {
  await withTempDir(async (directory) => {
    const filePath = path.join(directory, 'tasks.json');
    await writeFile(filePath, '{ invalid json', 'utf8');
    await assert.rejects(loadTasks(filePath), /Could not parse task data/);
    assert.equal(await readFile(filePath, 'utf8'), '{ invalid json');
  });
});

test('loadTasks rejects an invalid document shape', async () => {
  await withTempDir(async (directory) => {
    const filePath = path.join(directory, 'tasks.json');
    await writeFile(filePath, JSON.stringify({ tasks: [sampleTask] }), 'utf8');
    await assert.rejects(loadTasks(filePath), /must be a JSON array/);
  });
});

test('loadTasks rejects invalid task records', async () => {
  await withTempDir(async (directory) => {
    const filePath = path.join(directory, 'tasks.json');
    await writeFile(filePath, JSON.stringify([{ id: 'broken' }]), 'utf8');
    await assert.rejects(loadTasks(filePath), /invalid task at index 0/);
  });
});

test('saveTasks creates missing parent directories', async () => {
  await withTempDir(async (directory) => {
    const filePath = path.join(directory, 'data', 'nested', 'tasks.json');
    await saveTasks(filePath, []);
    assert.deepEqual(await loadTasks(filePath), []);
  });
});
