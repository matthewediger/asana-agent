import * as Asana from 'asana';

function getClient(): Asana.ApiClient {
  if (!process.env.ASANA_ACCESS_TOKEN) {
    throw new Error('ASANA_ACCESS_TOKEN environment variable is not set');
  }
  const client = new Asana.ApiClient();
  client.authentications.token.accessToken = process.env.ASANA_ACCESS_TOKEN;
  return client;
}

export interface AsanaTask {
  gid: string;
  name: string;
  completed: boolean;
  due_on?: string;
  notes?: string;
  assignee?: { gid: string; name: string };
  projects?: { gid: string; name: string }[];
}

export interface TaskDetails extends AsanaTask {
  created_at: string;
  modified_at: string;
  subtasks?: { gid: string; name: string; completed: boolean }[];
  tags?: { gid: string; name: string }[];
  custom_fields?: { gid: string; name: string; display_value: string }[];
}

export async function getMyTasks(workspaceGid?: string): Promise<AsanaTask[]> {
  try {
    const client = getClient();
    const usersApi = new Asana.UsersApi(client);
    const tasksApi = new Asana.TasksApi(client);

    const meResponse = await usersApi.getUser('me', {});
    const me = meResponse.data;
    const workspace = workspaceGid || me.workspaces?.[0]?.gid;

    if (!workspace) {
      throw new Error('No workspace found');
    }

    const tasksResponse = await tasksApi.getTasks({
      assignee: 'me',
      workspace,
      opt_fields: 'name,completed,due_on,notes,assignee.name,projects.name',
    });

    return (tasksResponse.data || []) as unknown as AsanaTask[];
  } catch (error) {
    console.error('Asana API error:', error);
    throw error;
  }
}

export async function getTaskDetails(taskGid: string): Promise<TaskDetails> {
  const client = getClient();
  const tasksApi = new Asana.TasksApi(client);

  const taskResponse = await tasksApi.getTask(taskGid, {
    opt_fields: 'name,completed,due_on,notes,assignee.name,projects.name,created_at,modified_at,tags.name,custom_fields.name,custom_fields.display_value',
  });

  const subtasksResponse = await tasksApi.getSubtasksForTask(taskGid, {
    opt_fields: 'name,completed',
  });

  return {
    ...(taskResponse.data as unknown as TaskDetails),
    subtasks: (subtasksResponse.data || []) as { gid: string; name: string; completed: boolean }[],
  };
}

export async function addComment(
  taskGid: string,
  text: string
): Promise<{ gid: string }> {
  const client = getClient();
  const storiesApi = new Asana.StoriesApi(client);

  const response = await storiesApi.createStoryForTask(
    { data: { text } },
    taskGid,
    {}
  );

  return { gid: response.data.gid };
}

export async function addSubtasks(
  taskGid: string,
  subtasks: { name: string; due_on?: string }[]
): Promise<{ gid: string; name: string }[]> {
  const client = getClient();
  const tasksApi = new Asana.TasksApi(client);
  const created: { gid: string; name: string }[] = [];

  for (const subtask of subtasks) {
    const response = await tasksApi.createSubtaskForTask(
      { data: { name: subtask.name, due_on: subtask.due_on } },
      taskGid,
      {}
    );
    created.push({ gid: response.data.gid, name: response.data.name });
  }

  return created;
}

export async function updateTask(
  taskGid: string,
  updates: {
    name?: string;
    notes?: string;
    due_on?: string;
    completed?: boolean;
  }
): Promise<AsanaTask> {
  const client = getClient();
  const tasksApi = new Asana.TasksApi(client);

  const response = await tasksApi.updateTask(
    { data: updates },
    taskGid,
    {}
  );

  return response.data as unknown as AsanaTask;
}
