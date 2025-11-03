import { AgentOutput } from '../types';
export declare class CoordinatorAgent {
    private frontendAgent;
    private backendAgent;
    constructor();
    processBrief(brief: string): Promise<AgentOutput>;
    integrateOutputs(output: AgentOutput, outputDir: string): Promise<void>;
    generateValidationReport(output: AgentOutput): void;
}
//# sourceMappingURL=coordinator.d.ts.map