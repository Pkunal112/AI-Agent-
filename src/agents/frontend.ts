import { Task, GeneratedCode } from '../types';
import { generateFrontendCode } from '../utils/llm';
import { logger } from '../utils/logger';

export class FrontendAgent {
  async generateCode(tasks: Task[]): Promise<GeneratedCode['frontend']> {
    try {
      logger.info(`Frontend Agent: Generating code for ${tasks.length} tasks`);

      const taskDescriptions = tasks.map(t => t.description);
      const code = await generateFrontendCode(taskDescriptions);

      // Parse the generated code (assuming LLM returns structured output)
      // For simplicity, we'll assume the code is in a specific format
      const result = {
        components: {
          'Header.tsx': '// Header component\n' + code.split('---')[0] || '',
          'Main.tsx': '// Main component\n' + code.split('---')[1] || '',
        },
        styles: '/* Tailwind CSS styles */',
        main: code,
      };

      logger.success('Frontend Agent: Code generation completed');
      return result;
    } catch (error) {
      logger.error(`Frontend Agent: Failed to generate code: ${error}`);
      throw error;
    }
  }
}
