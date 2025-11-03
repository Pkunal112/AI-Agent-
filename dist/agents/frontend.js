"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrontendAgent = void 0;
const llm_1 = require("../utils/llm");
const logger_1 = require("../utils/logger");
class FrontendAgent {
    async generateCode(tasks) {
        try {
            logger_1.logger.info(`Frontend Agent: Generating code for ${tasks.length} tasks`);
            const taskDescriptions = tasks.map(t => t.description);
            const code = await (0, llm_1.generateFrontendCode)(taskDescriptions);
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
            logger_1.logger.success('Frontend Agent: Code generation completed');
            return result;
        }
        catch (error) {
            logger_1.logger.error(`Frontend Agent: Failed to generate code: ${error}`);
            throw error;
        }
    }
}
exports.FrontendAgent = FrontendAgent;
//# sourceMappingURL=frontend.js.map