import { execFileSync } from 'node:child_process';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  export interface ProvidedContext {
    supabaseUrl: string;
    supabaseAnonKey: string;
  }
}

/** Reads the running local stack's URL and public key, so no keys are stored in the repo. */
export default function setup(project: TestProject) {
  const status = execFileSync('supabase', ['status', '-o', 'env'], { encoding: 'utf8' });
  const read = (name: string) => {
    const value = new RegExp(`^${name}="?([^"\n]+)"?$`, 'm').exec(status)?.[1];
    if (!value) throw new Error(`\`supabase status\` did not report ${name}`);
    return value;
  };

  project.provide('supabaseUrl', read('API_URL'));
  project.provide('supabaseAnonKey', read('ANON_KEY'));
}
