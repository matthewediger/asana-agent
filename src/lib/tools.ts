import Anthropic from '@anthropic-ai/sdk';
import {
  getMyTasks,
  getTaskDetails,
  addComment,
  addSubtasks,
  updateTask,
} from './asana';

export const tools: Anthropic.Tool[] = [
  {
    name: 'get_my_tasks',
    description:
      'Get all tasks assigned to the current user. Returns a list of tasks with their basic information including name, completion status, due date, and project.',
    input_schema: {
      type: 'object' as const,
      properties: {
        workspace_gid: {
          type: 'string',
          description:
            'Optional workspace GID to filter tasks. If not provided, uses the first workspace.',
        },
      },
      required: [],
    },
  },
  {
    name: 'get_task_details',
    description:
      'Get detailed information about a specific task including subtasks, tags, custom fields, and timestamps.',
    input_schema: {
      type: 'object' as const,
      properties: {
        task_gid: {
          type: 'string',
          description: 'The GID (unique identifier) of the task to retrieve.',
        },
      },
      required: ['task_gid'],
    },
  },
  {
    name: 'add_comment',
    description: 'Add a comment to a specific task.',
    input_schema: {
      type: 'object' as const,
      properties: {
        task_gid: {
          type: 'string',
          description: 'The GID of the task to comment on.',
        },
        text: {
          type: 'string',
          description: 'The text content of the comment.',
        },
      },
      required: ['task_gid', 'text'],
    },
  },
  {
    name: 'add_subtasks',
    description: 'Add one or more subtasks to a parent task.',
    input_schema: {
      type: 'object' as const,
      properties: {
        task_gid: {
          type: 'string',
          description: 'The GID of the parent task.',
        },
        subtasks: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                description: 'The name of the subtask.',
              },
              due_on: {
                type: 'string',
                description:
                  'Optional due date in YYYY-MM-DD format.',
              },
            },
            required: ['name'],
          },
          description: 'Array of subtasks to create.',
        },
      },
      required: ['task_gid', 'subtasks'],
    },
  },
  {
    name: 'update_task',
    description:
      'Update a task\'s properties such as name, notes, due date, or completion status.',
    input_schema: {
      type: 'object' as const,
      properties: {
        task_gid: {
          type: 'string',
          description: 'The GID of the task to update.',
        },
        name: {
          type: 'string',
          description: 'New name for the task.',
        },
        notes: {
          type: 'string',
          description: 'New notes/description for the task.',
        },
        due_on: {
          type: 'string',
          description: 'New due date in YYYY-MM-DD format.',
        },
        completed: {
          type: 'boolean',
          description: 'Set to true to mark the task as complete.',
        },
      },
      required: ['task_gid'],
    },
  },
];

export async function executeTool(
  name: string,
  input: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    case 'get_my_tasks':
      return await getMyTasks(input.workspace_gid as string | undefined);

    case 'get_task_details':
      return await getTaskDetails(input.task_gid as string);

    case 'add_comment':
      return await addComment(input.task_gid as string, input.text as string);

    case 'add_subtasks':
      return await addSubtasks(
        input.task_gid as string,
        input.subtasks as { name: string; due_on?: string }[]
      );

    case 'update_task':
      return await updateTask(input.task_gid as string, {
        name: input.name as string | undefined,
        notes: input.notes as string | undefined,
        due_on: input.due_on as string | undefined,
        completed: input.completed as boolean | undefined,
      });

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
