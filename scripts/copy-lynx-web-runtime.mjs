import { cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

await cp(
  path.join(
    projectRoot,
    'node_modules/@lynx-js/web-core/dist/client_prod/static',
  ),
  path.join(projectRoot, 'dist/static'),
  { recursive: true, force: true },
);
