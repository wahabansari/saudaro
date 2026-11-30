import net from 'node:net';
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { ROOT } from './services.ts';

const service = process.argv[2];
const preferredPort = Number(process.argv[3]);

if (!service || !Number.isInteger(preferredPort)) {
  throw new Error('Usage: tsx scripts/db-studio.ts <service> <preferred-port>');
}

function isFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => server.close(() => resolve(true)));
    server.listen(port, '127.0.0.1');
  });
}

let port = preferredPort;
while (!(await isFree(port))) port += 1;

if (port !== preferredPort) {
  console.log(`${service} Studio: preferred port ${preferredPort} is busy; using ${port}.`);
}

const drizzleKit = join(ROOT, 'node_modules', 'drizzle-kit', 'bin.cjs');
const child = spawn(process.execPath, [drizzleKit, 'studio', '--port', String(port)], {
  cwd: process.cwd(),
  env: process.env,
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
