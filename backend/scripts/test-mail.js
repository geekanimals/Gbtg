// Checks the SMTP lines in .env by sending one email:  npm run mail -- someone@example.com
import { env } from '../src/config/env.js';
import { sendMail } from '../src/services/mail.js';

const to = process.argv[2];
if (!to?.includes('@')) {
  console.log('Add an address:  npm run mail -- someone@example.com');
} else if (!env.hasMail) {
  console.log('SMTP_HOST in .env is empty, so nothing can be sent yet.');
} else {
  const isSent = await sendMail({
    to,
    title: 'Email works',
    lines: ['This is a test from the backend of Give Back To Gurugram.'],
  });
  console.log(
    isSent ? `Sent to ${to}. Look in the spam folder too.` : 'Not sent, see the reason above.',
  );
}
process.exit(0);
