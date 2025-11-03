"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackendAgent = void 0;
const llm_1 = require("../utils/llm");
const logger_1 = require("../utils/logger");
class BackendAgent {
    async generateCode(tasks) {
        try {
            logger_1.logger.info(`Backend Agent: Generating code for ${tasks.length} tasks`);
            const taskDescriptions = tasks.map(t => t.description);
            const code = await (0, llm_1.generateBackendCode)(taskDescriptions);
            // Parse the generated code
            const result = {
                models: {
                    'User.js': '// User model\n' + code.split('---')[0] || '',
                },
                routes: {
                    'api.js': '// API routes\n' + code.split('---')[1] || '',
                },
                server: code,
            };
            logger_1.logger.success('Backend Agent: Code generation completed');
            return result;
        }
        catch (error) {
            logger_1.logger.error(`Backend Agent: Failed to generate code: ${error}`);
            throw error;
        }
    }
}
exports.BackendAgent = BackendAgent;
//# sourceMappingURL=backend.js.map