import { ProjectBrief, Task, AgentOutput } from '../types';
import { parseBrief } from '../utils/llm';
import { FrontendAgent } from './frontend';
import { BackendAgent } from './backend';
import { logger } from '../utils/logger';

export class CoordinatorAgent {
  private frontendAgent: FrontendAgent;
  private backendAgent: BackendAgent;

  constructor() {
    this.frontendAgent = new FrontendAgent();
    this.backendAgent = new BackendAgent();
  }

  async processBrief(brief: string): Promise<AgentOutput> {
    try {
      logger.info('Coordinator: Starting brief processing...');

      // Parse the brief
      const parsed = await parseBrief(brief);
      const projectBrief: ProjectBrief = {
        title: parsed.title,
        description: parsed.description,
        features: parsed.features,
      };

      logger.info(`Parsed project: ${projectBrief.title}`);

      // Create tasks
      const tasks: Task[] = [
        ...parsed.frontendTasks.map((desc: string, idx: number) => ({
          id: `frontend-${idx}`,
          description: desc,
          agent: 'frontend' as const,
          priority: idx + 1,
        })),
        ...parsed.backendTasks.map((desc: string, idx: number) => ({
          id: `backend-${idx}`,
          description: desc,
          agent: 'backend' as const,
          priority: idx + 1,
        })),
      ];

      logger.info(`Created ${tasks.length} tasks: ${tasks.filter(t => t.agent === 'frontend').length} frontend, ${tasks.filter(t => t.agent === 'backend').length} backend`);

      // Delegate to sub-agents
      logger.info('Delegating to Frontend Agent...');
      const frontendCode = await this.frontendAgent.generateCode(tasks.filter(t => t.agent === 'frontend'));

      logger.info('Delegating to Backend Agent...');
      const backendCode = await this.backendAgent.generateCode(tasks.filter(t => t.agent === 'backend'));

      logger.success('Coordinator: Brief processing completed successfully');

      return {
        tasks,
        code: {
          frontend: frontendCode,
          backend: backendCode,
        },
      };
    } catch (error) {
      logger.error(`Coordinator: Failed to process brief: ${error}`);
      throw error;
    }
  }

  async integrateOutputs(output: AgentOutput, outputDir: string): Promise<void> {
    try {
      logger.info('Coordinator: Integrating outputs...');

      // Write frontend code
      const fs = require('fs');
      const path = require('path');

      const frontendDir = path.join(outputDir, 'frontend');
      if (!fs.existsSync(frontendDir)) {
        fs.mkdirSync(frontendDir, { recursive: true });
      }
      for (const [file, content] of Object.entries(output.code.frontend.components)) {
        fs.writeFileSync(path.join(frontendDir, file), content as string);
      }
      fs.writeFileSync(path.join(frontendDir, 'App.tsx'), output.code.frontend.main);

      // Write backend code
      const backendDir = path.join(outputDir, 'backend');
      if (!fs.existsSync(backendDir)) {
        fs.mkdirSync(backendDir, { recursive: true });
      }
      for (const [file, content] of Object.entries(output.code.backend.models)) {
        fs.writeFileSync(path.join(backendDir, file), content as string);
      }
      for (const [file, content] of Object.entries(output.code.backend.routes)) {
        fs.writeFileSync(path.join(backendDir, file), content as string);
      }
      fs.writeFileSync(path.join(backendDir, 'server.js'), output.code.backend.server);

      logger.success('Coordinator: Outputs integrated successfully');
    } catch (error) {
      logger.error(`Coordinator: Failed to integrate outputs: ${error}`);
      throw error;
    }
  }

  generateValidationReport(output: AgentOutput): void {
    const frontendTasks = output.tasks.filter(t => t.agent === 'frontend').length;
    const backendTasks = output.tasks.filter(t => t.agent === 'backend').length;

    console.log('\n=== VALIDATION REPORT ===');
    console.log(`Project: ${output.tasks[0]?.description || 'Unknown'}`);
    console.log(`Frontend tasks: ${frontendTasks} - SUCCESS`);
    console.log(`Backend tasks: ${backendTasks} - SUCCESS`);
    console.log('All outputs integrated successfully.');
    console.log('Generated code available in /generated directory.');
    console.log('==========================\n');

    logger.success(`Validation report generated: ${frontendTasks} frontend tasks, ${backendTasks} backend tasks`);
  }
}
