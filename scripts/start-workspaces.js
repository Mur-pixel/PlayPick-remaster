const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const rootDir = process.cwd();
const rootPackageJson = require(path.join(rootDir, "package.json"));
const workspaces = Array.isArray(rootPackageJson.workspaces)
  ? rootPackageJson.workspaces
  : rootPackageJson.workspaces?.packages ?? [];

if (workspaces.length === 0) {
  console.error("No workspaces configured in the root package.json.");
  process.exit(1);
}

const children = [];
let shuttingDown = false;

function stopChildren(exitCode) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  for (const child of children) {
    if (!child.killed) {
      child.kill("SIGTERM");
    }
  }

  setTimeout(() => process.exit(exitCode), 200);
}

for (const workspacePath of workspaces) {
  const workspaceDir = path.join(rootDir, workspacePath);
  const packageJsonPath = path.join(workspaceDir, "package.json");

  if (!fs.existsSync(packageJsonPath)) {
    console.warn(`[${workspacePath}] skipped: package.json not found`);
    continue;
  }

  const workspacePackageJson = require(packageJsonPath);

  if (!workspacePackageJson.scripts?.start) {
    console.warn(`[${workspacePath}] skipped: no start script`);
    continue;
  }

  const command = process.platform === "win32" ? "cmd.exe" : "npm";
  const args =
    process.platform === "win32"
      ? ["/d", "/s", "/c", "npm run start"]
      : ["run", "start"];

  const child = spawn(command, args, {
    cwd: workspaceDir,
    stdio: "inherit",
    shell: false,
  });

  child.on("exit", (code, signal) => {
    if (shuttingDown) {
      return;
    }

    if (signal) {
      console.error(`[${workspacePath}] exited with signal ${signal}`);
      stopChildren(1);
      return;
    }

    if (code !== 0) {
      console.error(`[${workspacePath}] exited with code ${code}`);
      stopChildren(code ?? 1);
    }
  });

  child.on("error", (error) => {
    if (shuttingDown) {
      return;
    }

    console.error(`[${workspacePath}] failed to start: ${error.message}`);
    stopChildren(1);
  });

  children.push(child);
}

if (children.length === 0) {
  console.error("No workspace start scripts found.");
  process.exit(1);
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => stopChildren(0));
}
