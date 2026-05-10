import * as path from 'node:path';
import cors from '@fastify/cors';
import AutoLoad, {} from '@fastify/autoload';
import {} from 'fastify';
import { fileURLToPath } from 'node:url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Pass --options via CLI arguments in command to enable these options.
const options = {};
const app = async (fastify, opts) => {
    await fastify.register(cors, { origin: true });
    // Do not touch the following lines
    // This loads all plugins defined in plugins
    // those should be support plugins that are reused
    // through your application
    // eslint-disable-next-line no-void
    void fastify.register(AutoLoad, {
        dir: path.join(__dirname, 'plugins'),
        options: opts,
        forceESM: true
    });
    // This loads all plugins defined in routes
    // define your routes in one of these
    // eslint-disable-next-line no-void
    void fastify.register(AutoLoad, {
        dir: path.join(__dirname, 'routes'),
        options: opts,
        forceESM: true
    });
};
export default app;
export { app, options };
//# sourceMappingURL=app.js.map