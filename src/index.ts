import { CoordinatorAgent } from './agents/coordinator';
import * as dotenv from 'dotenv';
import { logger } from './utils/logger';

// Load environment variables
dotenv.config();

const sampleBrief = `
Build a simple task management app. Users should be able to create, read, update, and delete tasks. The app should have a frontend with React and a backend with Express.js. Use MongoDB for data storage.
`;

async function main() {
  try {
    // Check for CLI input or use sample brief
    const args = process.argv.slice(2);
    let brief: string;

    if (args.length > 0) {
      brief = args.join(' ');
      logger.info('Using custom brief from CLI');
    } else {
      brief = sampleBrief;
      logger.info('Using sample brief');
    }

    const coordinator = new CoordinatorAgent();

    console.log('Processing project brief...');
    const output = await coordinator.processBrief(brief);

    console.log('Integrating outputs...');
    await coordinator.integrateOutputs(output, './generated');

    // Generate validation report
    coordinator.generateValidationReport(output);

    console.log('Project generated successfully in ./generated');
    logger.success('Main execution completed successfully');
  } catch (error) {
    logger.error(`Main execution failed: ${error}`);
    console.error('Error:', error);
    process.exit(1);
  }
}

main();
