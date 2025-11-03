# Multi-Agent AI System for Project Brief Translation

## Overview

This system automates the conversion of high-level project briefs into actionable technical deliverables through specialized AI agents. It implements a coordinated AI architecture with one Coordinator Agent and two specialized Sub-Agents (Frontend and Backend) that translate user-provided project briefs into structured technical tasks and initial implementation code.

## System Architecture

### Components

#### Coordinator Agent
- **Input**: Natural language project brief
- **Output**: Structured technical specification and task list
- **Responsibilities**:
  - Parse and understand project brief
  - Identify project scope, features, and deliverables
  - Delegate UI-related tasks to Frontend Agent
  - Delegate server-side logic to Backend Agent
  - Integrate outputs into a unified project folder

#### Frontend Agent
- **Input**: UI/UX requirements and component specifications
- **Output**: React-based UI components
- **Responsibilities**:
  - Generate responsive and reusable components using React and Tailwind CSS
  - Handle routing, state management, and API integration
  - Follow clean code and accessibility standards

#### Backend Agent
- **Input**: Data models, API endpoints, and business logic specifications
- **Output**: REST or GraphQL backend implementation
- **Responsibilities**:
  - Define database schema and relationships
  - Create authentication, authorization, and validation workflows
  - Build scalable API endpoints
  - Implement error handling and logging

## Workflow

1. User submits a project brief
2. Coordinator analyzes the brief and extracts entities, actions, and relationships
3. Coordinator creates a structured task list
4. Tasks are delegated to Frontend and Backend Agents
5. Each sub-agent generates code for its scope
6. Coordinator collects outputs and merges them into a single project repository
7. Coordinator optionally runs validation tests (linting, type checks, schema validation)

## Installation and Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd multi-agent-ai-system
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Configuration

The system uses the following configuration:
- **LLM**: OpenAI GPT-3.5-turbo via LangChain
- **Frontend**: React + Tailwind CSS
- **Backend**: Express.js + MongoDB
- **Orchestration**: Custom agent manager with LangChain

## Usage

### Running with Sample Brief

```bash
npm run start
```

This will process a sample task management app brief and generate code in the `./generated` directory.

### Running with Custom Brief

```bash
npm run start "Build a blog application with user authentication and post management"
```

### Development Mode

```bash
npm run dev
```

## Commands

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Run the system with sample brief
- `npm run dev` - Run in development mode with ts-node

## Output Structure

After running the system, generated code will be available in the `./generated` directory:

```
generated/
├── frontend/
│   ├── Header.tsx
│   ├── Main.tsx
│   └── App.tsx
└── backend/
    ├── User.js
    ├── api.js
    └── server.js
```

## Example Usage

### Input Brief
```
Build a task management app with user authentication and task sharing.
Features:
- User registration and login
- Create, edit, delete tasks
- Share tasks with other users
- Task categories and priorities
- Dashboard with task overview
```

### Coordinator's Task Breakdown
- **Frontend Tasks**: Login form, task list, dashboard, user profile
- **Backend Tasks**: User authentication, task CRUD operations, sharing logic

### Generated Code Snippets

**Frontend (React + Tailwind)**:
```tsx
// TaskList component
const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const response = await fetch('/api/tasks');
    const data = await response.json();
    setTasks(data);
  };

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className="task-item">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  );
};
```

**Backend (Express.js)**:
```javascript
// Task routes
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/tasks', async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

## Validation Report

After processing, the system generates a validation report:

```
=== VALIDATION REPORT ===
Project: Task Management App
Frontend tasks: 4 - SUCCESS
Backend tasks: 3 - SUCCESS
All outputs integrated successfully.
Generated code available in /generated directory.
==========================
```

## Technical Stack

- **Core**: Node.js, TypeScript
- **Frontend**: React.js, Tailwind CSS
- **Backend**: Express.js, MongoDB
- **Orchestration**: LangChain
- **AI**: OpenAI GPT-3.5-turbo

## Non-Functional Requirements

- **Scalability**: Support projects with multiple modules
- **Extensibility**: Allow adding more specialized agents
- **Code Quality**: Enforce linting, type safety, and modular structure
- **Security**: Follow best practices for data validation and authentication
- **Performance**: Minimize response latency for code generation (<5 seconds)

## Future Enhancements

- Add UI/UX Designer Agent for mockup generation
- Add Testing Agent for unit and integration test creation
- Integrate CI/CD automation
- Enable multi-language code generation (Python, Go)
- Add DevOps Agent for deployment configurations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License
