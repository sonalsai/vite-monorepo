import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig(() => {
  const args = process.argv;
  const appArg = args.find((arg) => arg.startsWith("--app="));
  const appName = appArg ? appArg.split("=")[1] : "react-app-1";

  const projectRoot = resolve(__dirname, `projects/${appName}`);
  const port = appName === "react-app-2" ? 3002 : 3001;

  console.log(`Running ${appName} on port ${port}`);

  return {
    plugins: [react()],
    root: projectRoot,
    server: {
      port: port,
    },
    build: {
      outDir: resolve(__dirname, `dist/${appName}`),
      emptyOutDir: true,
      rollupOptions: {
        input: resolve(projectRoot, "index.html"),
      },
    },
  };
});
