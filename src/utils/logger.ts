import * as fs from 'fs';
import * as path from 'path';

export class Logger {
  private logFile: string;

  constructor(logFile: string = 'system.log') {
    this.logFile = path.join(process.cwd(), logFile);
  }

  private log(level: string, message: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${level}: ${message}\n`;

    console.log(logMessage.trim());

    try {
      fs.appendFileSync(this.logFile, logMessage);
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

  info(message: string): void {
    this.log('INFO', message);
  }

  warn(message: string): void {
    this.log('WARN', message);
  }

  error(message: string): void {
    this.log('ERROR', message);
  }

  success(message: string): void {
    this.log('SUCCESS', message);
  }
}

export const logger = new Logger();
