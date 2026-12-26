import { app } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { addFirstContent } from './services/firstContent.js';
import { carryOnAll } from './services/newsletter.js';

try {
  await connectDatabase();
} catch (error) {
  console.error('\nCould not connect to MongoDB. Check MONGODB_URI in backend/.env and that');
  console.error(`the database is running and allows this computer.\n\n  ${error.message}\n`);
  process.exit(1);
}

const added = await addFirstContent();
if (added.length > 0) console.log(`First content added:\n  ${added.join('\n  ')}`);

carryOnAll().catch((error) => console.error('Newsletter:', error.message));

const server = app.listen(env.PORT, env.HOST || undefined, (error) => {
  if (error) {
    console.error(
      error.code === 'EADDRINUSE'
        ? `Port ${env.PORT} is already in use. Change PORT in backend/.env.`
        : error.message,
    );
    process.exit(1);
  }
  console.log(`Backend is running: http://localhost:${env.PORT}/api/health`);
  console.log(`  Files: ${env.hasR2 ? 'Cloudflare R2' : 'backend/uploads folder'}`);
  console.log(`  Email: ${env.hasMail ? env.SMTP_HOST : 'not set up, nothing is sent'}`);
});

// Finish open requests before stopping.
const stop = () => {
  server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
};
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
