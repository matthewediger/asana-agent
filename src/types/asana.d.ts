declare module 'asana' {
  interface TokenAuth {
    type: string;
    accessToken: string;
  }

  export class ApiClient {
    authentications: {
      token: TokenAuth;
    };
  }

  interface UserData {
    gid: string;
    name: string;
    email?: string;
    workspaces?: { gid: string; name: string; resource_type: string }[];
  }

  interface TaskData {
    gid: string;
    name: string;
    completed?: boolean;
    due_on?: string;
    notes?: string;
    assignee?: { gid: string; name: string };
    projects?: { gid: string; name: string }[];
    created_at?: string;
    modified_at?: string;
    tags?: { gid: string; name: string }[];
    custom_fields?: { gid: string; name: string; display_value: string }[];
  }

  interface StoryData {
    gid: string;
    text?: string;
  }

  interface ApiResponse<T> {
    data: T;
  }

  interface ApiListResponse<T> {
    data: T[];
  }

  export class UsersApi {
    constructor(client: ApiClient);
    getUser(
      userGid: string,
      opts: Record<string, unknown>
    ): Promise<ApiResponse<UserData>>;
  }

  export class TasksApi {
    constructor(client: ApiClient);
    getTasks(opts: {
      assignee?: string;
      workspace?: string;
      opt_fields?: string;
    }): Promise<ApiListResponse<TaskData>>;
    getTask(
      taskGid: string,
      opts: { opt_fields?: string }
    ): Promise<ApiResponse<TaskData>>;
    getSubtasksForTask(
      taskGid: string,
      opts: { opt_fields?: string }
    ): Promise<ApiListResponse<TaskData>>;
    createSubtaskForTask(
      body: { data: { name: string; due_on?: string } },
      taskGid: string,
      opts: Record<string, unknown>
    ): Promise<ApiResponse<TaskData>>;
    updateTask(
      body: {
        data: {
          name?: string;
          notes?: string;
          due_on?: string;
          completed?: boolean;
        };
      },
      taskGid: string,
      opts: Record<string, unknown>
    ): Promise<ApiResponse<TaskData>>;
  }

  export class StoriesApi {
    constructor(client: ApiClient);
    createStoryForTask(
      body: { data: { text: string } },
      taskGid: string,
      opts: Record<string, unknown>
    ): Promise<ApiResponse<StoryData>>;
  }
}
