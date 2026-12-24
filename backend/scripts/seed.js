// Fills the content lists that never had any entries, the same as the server does when it starts.
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { addFirstContent } from '../src/services/firstContent.js';

try {
  await connectDatabase();
} catch (error) {
  console.error(
    `Could not connect to MongoDB. Check MONGODB_URI in backend/.env.\n  ${error.message}`,
  );
  process.exit(1);
}
const added = await addFirstContent();
console.log(
  added.length > 0 ? added.join('\n') : 'Everything is there already. Nothing was changed.',
);
await disconnectDatabase();
