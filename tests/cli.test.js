import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cliPath = path.join(projectRoot, 'src', 'cli.js');

function executeCli(args, filePath) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    cwd: projectRoot,
    encoding: 'utf8',
    env: { ...process.env, TASK_BOARD_FILE: filePath },
  });
}

async function withTaskFile(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'task-board-cli-'));
  const filePath = path.join(directory, 'data', 'tasks.json');
  try {
    await run(filePath);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test('CLI adds and lists a task with a Unicode title and assignee', async () => {
  await withTaskFile(async (filePath) => {
    const added = executeCli(['add', 'Prepare résumé review', 'Zoë 工程师'], filePath);
    assert.equal(added.status, 0, added.stderr);
    assert.match(added.stdout, /Created task/);

    const listed = executeCli(['list'], filePath);
    assert.equal(listed.status, 0, listed.stderr);
    assert.match(listed.stdout, /Prepare résumé review/);
    assert.match(listed.stdout, /Zoë 工程师/);
  });
});

test('CLI lists an empty task board clearly', async () => {
  await withTaskFile(async (filePath) => {
    const result = executeCli(['list'], filePath);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /No tasks found/);
  });
});

test('CLI reports usage for missing add arguments', async () => {
  await withTaskFile(async (filePath) => {
    const result = executeCli(['add'], filePath);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Usage:/);
  });
});

test('CLI completes a known task', async () => {
  await withTaskFile(async (filePath) => {
    const added = executeCli(['add', 'Ship the release'], filePath);
    assert.equal(added.status, 0, added.stderr);
    const id = JSON.parse(await readFile(filePath, 'utf8'))[0].id;

    const completed = executeCli(['complete', id], filePath);
    assert.equal(completed.status, 0, completed.stderr);
    assert.match(completed.stdout, /completed/i);
    const stored = JSON.parse(await readFile(filePath, 'utf8'));
    assert.equal(stored[0].status, 'completed');
  });
});

test('CLI rejects unknown task IDs without changing stored tasks', async () => {
  await withTaskFile(async (filePath) => {
    executeCli(['add', 'Keep this task'], filePath);
    const before = await readFile(filePath, 'utf8');
    const result = executeCli(['complete', 'unknown-id'], filePath);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Task not found: unknown-id/);
    assert.equal(await readFile(filePath, 'utf8'), before);
  });
});

test('CLI rejects an unknown command with usage help', async () => {
  await withTaskFile(async (filePath) => {
    const result = executeCli(['remove', 'task-1'], filePath);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Usage:/);
  });
});
