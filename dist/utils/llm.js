"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateBackendCode = exports.generateFrontendCode = exports.parseBrief = exports.generateResponse = void 0;
const openai_1 = require("@langchain/openai");
const dotenv_1 = require("dotenv");
const logger_1 = require("./logger");
// Load environment variables
(0, dotenv_1.config)();
const llm = new openai_1.ChatOpenAI({
    openAIApiKey: process.env.OPENROUTER_API_KEY,
    modelName: 'minimax/minimax-01',
    temperature: 0.7,
    maxTokens: 1000,
    configuration: {
        baseURL: 'https://openrouter.ai/api/v1',
    },
});
const generateResponse = async (prompt) => {
    try {
        logger_1.logger.info('Generating LLM response...');
        const result = await llm.invoke(prompt);
        logger_1.logger.success('LLM response generated successfully');
        return result.content;
    }
    catch (error) {
        logger_1.logger.error(`Failed to generate LLM response: ${error}`);
        throw error;
    }
};
exports.generateResponse = generateResponse;
const parseBrief = async (brief) => {
    try {
        logger_1.logger.info('Parsing project brief...');
        const prompt = `
      Parse the following project brief into structured features and tasks:
      ${brief}

      Output ONLY valid JSON with keys: title, description, features (array), frontendTasks (array), backendTasks (array). No additional text.
    `;
        const response = await (0, exports.generateResponse)(prompt);
        // Extract JSON from response if it contains extra text
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? jsonMatch[0] : response;
        const parsed = JSON.parse(jsonString);
        logger_1.logger.success('Brief parsed successfully');
        return parsed;
    }
    catch (error) {
        logger_1.logger.error(`Failed to parse brief: ${error}`);
        throw error;
    }
};
exports.parseBrief = parseBrief;
const generateFrontendCode = async (tasks) => {
    try {
        logger_1.logger.info('Generating frontend code...');
        const prompt = `
      Generate React components with Tailwind CSS for the following tasks:
      ${tasks.join('\n')}

      Output the complete code for a React app.
    `;
        const code = await (0, exports.generateResponse)(prompt);
        logger_1.logger.success('Frontend code generated successfully');
        return code;
    }
    catch (error) {
        logger_1.logger.error(`Failed to generate frontend code: ${error}`);
        throw error;
    }
};
exports.generateFrontendCode = generateFrontendCode;
const generateBackendCode = async (tasks) => {
    try {
        logger_1.logger.info('Generating backend code...');
        const prompt = `
      Generate Express.js API code for the following tasks:
      ${tasks.join('\n')}

      Include models, routes, and server setup.
    `;
        const code = await (0, exports.generateResponse)(prompt);
        logger_1.logger.success('Backend code generated successfully');
        return code;
    }
    catch (error) {
        logger_1.logger.error(`Failed to generate backend code: ${error}`);
        throw error;
    }
};
exports.generateBackendCode = generateBackendCode;
//# sourceMappingURL=llm.js.map