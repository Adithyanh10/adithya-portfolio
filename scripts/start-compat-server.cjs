const { spawn } = require("node:child_process");

const server = spawn(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "dev", "--port", "3000"],
  {
    env: { ...process.env, NEXT_DIST_DIR: ".next-compat" },
    stdio: "inherit",
  },
);

server.on("exit", (code) => process.exit(code ?? 1));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
