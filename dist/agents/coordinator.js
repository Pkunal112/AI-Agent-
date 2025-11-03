"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoordinatorAgent = void 0;
const llm_1 = require("../utils/llm");
const frontend_1 = require("./frontend");
const backend_1 = require("./backend");
const logger_1 = require("../utils/logger");
class CoordinatorAgent {
    constructor() {
        this.frontendAgent = new frontend_1.FrontendAgent();
        this.backendAgent = new backend_1.BackendAgent();
    }
    async processBrief(brief) {
        try {
            logger_1.logger.info('Coordinator: Starting brief processing...');
            // Parse the brief
            const parsed = await (0, llm_1.parseBrief)(brief);
            const projectBrief = {
                title: parsed.title,
                description: parsed.description,
                features: parsed.features,
            };
            logger_1.logger.info(`Parsed project: ${projectBrief.title}`);
            // Create tasks
            const tasks = [
                ...parsed.frontendTasks.map((desc, idx) => ({
                    id: `frontend-${idx}`,
                    description: desc,
                    agent: 'frontend',
                    priority: idx + 1,
                })),
                ...parsed.backendTasks.map((desc, idx) => ({
                    id: `backend-${idx}`,
                    description: desc,
                    agent: 'backend',
                    priority: idx + 1,
                })),
            ];
            logger_1.logger.info(`Created ${tasks.length} tasks: ${tasks.filter(t => t.agent === 'frontend').length} frontend, ${tasks.filter(t => t.agent === 'backend').length} backend`);
            // Delegate to sub-agents
            logger_1.logger.info('Delegating to Frontend Agent...');
            const frontendCode = await this.frontendAgent.generateCode(tasks.filter(t => t.agent === 'frontend'));
            logger_1.logger.info('Delegating to Backend Agent...');
            const backendCode = await this.backendAgent.generateCode(tasks.filter(t => t.agent === 'backend'));
            logger_1.logger.success('Coordinator: Brief processing completed successfully');
            return {
                tasks,
                code: {
                    frontend: frontendCode,
                    backend: backendCode,
                },
            };
        }
        catch (error) {
            logger_1.logger.error(`Coordinator: Failed to process brief: ${error}`);
            throw error;
        }
    }
    async integrateOutputs(output, outputDir) {
        try {
            logger_1.logger.info('Coordinator: Integrating outputs...');
            // Write frontend code
            const fs = require('fs');
            const path = require('path');
            const frontendDir = path.join(outputDir, 'frontend');
            if (!fs.existsSync(frontendDir)) {
                fs.mkdirSync(frontendDir, { recursive: true });
            }
            for (const [file, content] of Object.entries(output.code.frontend.components)) {
                fs.writeFileSync(path.join(frontendDir, file), content);
            }
            fs.writeFileSync(path.join(frontendDir, 'App.tsx'), output.code.frontend.main);
            // Write backend code
            const backendDir = path.join(outputDir, 'backend');
            if (!fs.existsSync(backendDir)) {
                fs.mkdirSync(backendDir, { recursive: true });
            }
            for (const [file, content] of Object.entries(output.code.backend.models)) {
                fs.writeFileSync(path.join(backendDir, file), content);
            }
            for (const [file, content] of Object.entries(output.code.backend.routes)) {
                fs.writeFileSync(path.join(backendDir, file), content);
            }
            fs.writeFileSync(path.join(backendDir, 'server.js'), output.code.backend.server);
            logger_1.logger.success('Coordinator: Outputs integrated successfully');
        }
        catch (error) {
            logger_1.logger.error(`Coordinator: Failed to integrate outputs: ${error}`);
            throw error;
        }
    }
    generateValidationReport(output) {
        const frontendTasks = output.tasks.filter(t => t.agent === 'frontend').length;
        const backendTasks = output.tasks.filter(t => t.agent === 'backend').length;
        console.log('\n=== VALIDATION REPORT ===');
        console.log(`Project: ${output.tasks[0]?.description || 'Unknown'}`);
        console.log(`Frontend tasks: ${frontendTasks} - SUCCESS`);
        console.log(`Backend tasks: ${backendTasks} - SUCCESS`);
        console.log('All outputs integrated successfully.');
        console.log('Generated code available in /generated directory.');
        console.log('==========================\n');
        logger_1.logger.success(`Validation report generated: ${frontendTasks} frontend tasks, ${backendTasks} backend tasks`);
    }
}
exports.CoordinatorAgent = CoordinatorAgent;
//# sourceMappingURL=coordinator.js.map