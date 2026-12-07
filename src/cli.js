#!/usr/bin/env node

import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { completeTask, createTask, listTasks } from './task-board.js';
import { loadTasks, saveTasks } from './task-store.js';

const USAGE = `Usage:
  node src/cli.js add <title> [assignee]
  node src/cli.js list
  node src/cli.js complete <id>

Examples:
  node src/cli.js add "Prepare release notes" "Shreyansh"
  node src/cli.js list
  node src/cli.js complete <task-id>`;

function getTaskFilePath() {
  return path.resolve(
    process.env.TASK_BOARD_FILE ?? path.join(process.cwd(), 'data', 'tasks.json'),
  );
}

function printUsage() {
  process.stderr.write(`${USAGE}\n`);
}

export async function main(args = process.argv.slice(2)) {
  const [command, ...commandArgs] = args;
  const filePath = getTaskFilePath();

  try {
    if (command === 'add') {
      const [title, assignee] = commandArgs;
      if (!title || commandArgs.length > 2) {
        printUsage();
        return 2;
      }

      const tasks = await loadTasks(filePath);
      const task = createTask({ title, assignee });
      await saveTasks(filePath, [...tasks, task]);
      process.stdout.write(
        `Created task ${task.id}: ${task.title} (assignee: ${task.assignee})\n`,
      );
      return 0;
    }

    if (command === 'list') {
      if (commandArgs.length > 0) {
        printUsage();
        return 2;
      }

      const tasks = listTasks(await loadTasks(filePath));
      if (tasks.length === 0) {
        process.stdout.write('No tasks found. Add one with the "add" command.\n');
        return 0;
      }

      for (const task of tasks) {
        process.stdout.write(
          `${task.id} | ${task.status} | ${task.title} | assignee: ${task.assignee}\n`,
        );
      }
      return 0;
    }

    if (command === 'complete') {
      const [taskId] = commandArgs;
      if (!taskId || commandArgs.length > 1) {
        printUsage();
        return 2;
      }

      const tasks = await loadTasks(filePath);
      const updatedTasks = completeTask(tasks, taskId);
      await saveTasks(filePath, updatedTasks);
      process.stdout.write(`Task ${taskId} marked completed.\n`);
      return 0;
    }

    printUsage();
    return 2;
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().then((exitCode) => {
    process.exitCode = exitCode;
  });
}
