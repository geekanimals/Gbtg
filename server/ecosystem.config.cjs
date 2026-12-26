// The two programs of the website on the server, kept running by PM2. Started by server/deploy.sh.
// Only the web server (nginx) talks to the frontend, and only the frontend talks to the backend.
const path = require("node:path");

const root = path.join(__dirname, "..");
const { WEB_PORT, NEXT_DIST_DIR } = process.env;

module.exports = {
  apps: [
    {
      name: "gbtg-backend",
      cwd: path.join(root, "backend"),
      script: "src/server.js",
      max_memory_restart: "500M",
      kill_timeout: 11000,
    },
    {
      name: "gbtg-frontend",
      cwd: path.join(root, "frontend"),
      script: "node_modules/next/dist/bin/next",
      args: `start -H 127.0.0.1 -p ${WEB_PORT}`,
      env: { NODE_ENV: "production", NEXT_DIST_DIR },
      max_memory_restart: "700M",
    },
  ],
};
