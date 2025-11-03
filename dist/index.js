"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const coordinator_1 = require("./agents/coordinator");
const dotenv = __importStar(require("dotenv"));
const logger_1 = require("./utils/logger");
// Load environment variables
dotenv.config();
const sampleBrief = `
Build a simple task management app. Users should be able to create, read, update, and delete tasks. The app should have a frontend with React and a backend with Express.js. Use MongoDB for data storage.
`;
async function main() {
    try {
        // Check for CLI input or use sample brief
        const args = process.argv.slice(2);
        let brief;
        if (args.length > 0) {
            brief = args.join(' ');
            logger_1.logger.info('Using custom brief from CLI');
        }
        else {
            brief = sampleBrief;
            logger_1.logger.info('Using sample brief');
        }
        const coordinator = new coordinator_1.CoordinatorAgent();
        console.log('Processing project brief...');
        const output = await coordinator.processBrief(brief);
        console.log('Integrating outputs...');
        await coordinator.integrateOutputs(output, './generated');
        // Generate validation report
        coordinator.generateValidationReport(output);
        console.log('Project generated successfully in ./generated');
        logger_1.logger.success('Main execution completed successfully');
    }
    catch (error) {
        logger_1.logger.error(`Main execution failed: ${error}`);
        console.error('Error:', error);
        process.exit(1);
    }
}
main();
//# sourceMappingURL=index.js.map