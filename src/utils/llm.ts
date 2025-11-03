import { ChatOpenAI } from '@langchain/openai';
import { config } from 'dotenv';
import { logger } from './logger';

// Load environment variables
config();

const llm = new ChatOpenAI({
  openAIApiKey: process.env.OPENROUTER_API_KEY,
  modelName: 'minimax/minimax-01',
  temperature: 0.7,
  maxTokens: 1000,
  configuration: {
    baseURL: 'https://openrouter.ai/api/v1',
  },
});

export const generateResponse = async (prompt: string): Promise<string> => {
  try {
    logger.info('Generating LLM response...');
    const result = await llm.invoke(prompt);
    logger.success('LLM response generated successfully');
    return result.content as string;
  } catch (error) {
    logger.error(`Failed to generate LLM response: ${error}`);
    throw error;
  }
};

export const parseBrief = async (brief: string): Promise<any> => {
  try {
    logger.info('Parsing project brief...');
    const prompt = `
      Parse the following project brief into structured features and tasks:
      ${brief}

      Output ONLY valid JSON with keys: title, description, features (array), frontendTasks (array), backendTasks (array). No additional text.
    `;
    const response = await generateResponse(prompt);
    // Extract JSON from response if it contains extra text
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : response;
    const parsed = JSON.parse(jsonString);
    logger.success('Brief parsed successfully');
    return parsed;
  } catch (error) {
    logger.error(`Failed to parse brief: ${error}`);
    throw error;
  }
};

export const generateFrontendCode = async (tasks: string[]): Promise<string> => {
  try {
    logger.info('Generating frontend code...');
    const prompt = `
      Generate React components with Tailwind CSS for the following tasks:
      ${tasks.join('\n')}

      Output the complete code for a React app.
    `;
    const code = await generateResponse(prompt);
    logger.success('Frontend code generated successfully');
    return code;
  } catch (error) {
    logger.error(`Failed to generate frontend code: ${error}`);
    throw error;
  }
};

export const generateBackendCode = async (tasks: string[]): Promise<string> => {
  try {
    logger.info('Generating backend code...');
    const prompt = `
      Generate Express.js API code for the following tasks:
      ${tasks.join('\n')}

      Include models, routes, and server setup.
    `;
    const code = await generateResponse(prompt);
    logger.success('Backend code generated successfully');
    return code;
  } catch (error) {
    logger.error(`Failed to generate backend code: ${error}`);
    throw error;
  }
};
