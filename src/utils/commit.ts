import { execSync } from 'node:child_process';

export const COMMIT_ID = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
