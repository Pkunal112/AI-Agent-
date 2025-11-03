export declare class Logger {
    private logFile;
    constructor(logFile?: string);
    private log;
    info(message: string): void;
    warn(message: string): void;
    error(message: string): void;
    success(message: string): void;
}
export declare const logger: Logger;
//# sourceMappingURL=logger.d.ts.map