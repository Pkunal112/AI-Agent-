import { Task, GeneratedCode } from '../types';
import { generateBackendCode } from '../utils/llm';
import { logger } from '../utils/logger';

export class BackendAgent {
  async generateCode(tasks: Task[]): Promise<GeneratedCode['backend']> {
    try {
      logger.info(`Backend Agent: Generating code for ${tasks.length} tasks`);

      const taskDescriptions = tasks.map(t => t.description);
      const code = await generateBackendCode(taskDescriptions);

      // Parse the generated code - assume it's a JSON object with file paths
      let files: { [key: string]: string };
      try {
        files = JSON.parse(code);
      } catch (e) {
        // If not JSON, create basic structure
        files = {
          'server.js': code,
          'models/Task.js': '// Task model\nconst mongoose = require(\'mongoose\');\n\nconst TaskSchema = new mongoose.Schema({\n  title: String,\n  description: String,\n  completed: { type: Boolean, default: false }\n});\n\nmodule.exports = mongoose.model(\'Task\', TaskSchema);',
          'routes/tasks.js': '// Task routes\nconst express = require(\'express\');\nconst router = express.Router();\nconst Task = require(\'../models/Task\');\n\nrouter.get(\'/\', async (req, res) => {\n  const tasks = await Task.find();\n  res.json(tasks);\n});\n\nrouter.post(\'/\', async (req, res) => {\n  const task = new Task(req.body);\n  await task.save();\n  res.json(task);\n});\n\nmodule.exports = router;',
        };
      }

      const result: GeneratedCode['backend'] = {
        models: {},
        routes: {},
        server: files['server.js'] || '',
      };

      // Organize files
      Object.keys(files).forEach(path => {
        if (path.startsWith('models/')) {
          result.models[path] = files[path];
        } else if (path.startsWith('routes/')) {
          result.routes[path] = files[path];
        }
      });

      logger.success('Backend Agent: Code generation completed');
      return result;
    } catch (error) {
      logger.error(`Backend Agent: Failed to generate code: ${error}`);
      throw error;
    }
  }
}
