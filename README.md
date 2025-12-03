# Asana Task Agent

An AI-powered assistant for managing Asana tasks using Claude's tool use capabilities.

## Features

- Chat interface to interact with your Asana tasks
- View all your assigned tasks
- Get detailed information about specific tasks
- Add comments to tasks
- Create subtasks
- Update task properties (name, notes, due date, completion status)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required environment variables:

- `ANTHROPIC_API_KEY` - Get from https://console.anthropic.com/
- `ASANA_ACCESS_TOKEN` - Get from https://app.asana.com/0/developer-console

3. Run the development server:

```bash
npm run dev
```

4. Open http://localhost:3000 in your browser.

## Usage

Type natural language requests in the chat interface:

- "Show me my tasks"
- "Get details for task 1234567890"
- "Add a comment to task 1234567890 saying 'Working on this now'"
- "Mark task 1234567890 as complete"
- "Add subtasks to task 1234567890: Research, Design, Implement"
- "Update task 1234567890 due date to 2024-12-31"

## Available Tools

| Tool | Description |
|------|-------------|
| `get_my_tasks` | Retrieve all tasks assigned to you |
| `get_task_details` | Get detailed info about a specific task |
| `add_comment` | Add a comment to a task |
| `add_subtasks` | Create subtasks under a parent task |
| `update_task` | Update task name, notes, due date, or completion status |

## Tech Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- Anthropic Claude API (tool use)
- Asana API
