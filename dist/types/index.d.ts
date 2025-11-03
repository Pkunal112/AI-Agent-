export interface ProjectBrief {
    title: string;
    description: string;
    features: string[];
    technologies?: string[];
}
export interface Task {
    id: string;
    description: string;
    agent: 'frontend' | 'backend';
    priority: number;
}
export interface GeneratedCode {
    frontend: {
        components: {
            [key: string]: string;
        };
        styles: string;
        main: string;
    };
    backend: {
        models: {
            [key: string]: string;
        };
        routes: {
            [key: string]: string;
        };
        server: string;
    };
}
export interface AgentOutput {
    tasks: Task[];
    code: GeneratedCode;
}
//# sourceMappingURL=index.d.ts.map