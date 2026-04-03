import { spawnSync } from "child_process";

export function clearConsole() {
  const platform = process.platform;

  switch (platform) {
    case "linux":
    case "darwin": {
      const result = spawnSync("clear", {
        stdio: "inherit"
      });

      if (result.error) {
        console.error(`Failed to clear console: ${result.error.message}`);
      }
      break;
    }

    case "win32": {
      const result = spawnSync("cmd", ["/c", "cls"], {
        stdio: "inherit"
      });

      if (result.error) {
        console.error(`Failed to clear console: ${result.error.message}`);
      }
      break;
    }

    default:
      console.error("Unsupported platform. Cannot clear console.");
  }
}
