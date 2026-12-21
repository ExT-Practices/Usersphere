import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const projectRoot = fileURLToPath(new URL('../..', import.meta.url));
const frontendRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, '');
  const frontendUrl = new URL(env.FRONTEND_URL || 'http://localhost:5173');
  const defaultPort = frontendUrl.protocol === 'https:' ? 443 : 80;

  return {
    root: frontendRoot,
    envDir: projectRoot,
    plugins: [react()],
    server: {
      host: frontendUrl.hostname,
      port: Number(frontendUrl.port || defaultPort),
      strictPort: true
    }
  };
});
