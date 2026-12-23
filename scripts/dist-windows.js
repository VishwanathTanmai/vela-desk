// The NSIS batch wrapper reparses quoted version strings. Use the native
// compiler in the same checksum-verified electron-builder toolset instead.
const path = require("node:path");
const { build, Platform, Arch } = require("electron-builder");
const { getMakeNsisPath } = require("app-builder-lib/out/toolsets/windows");
const { toolsets } = require("../package.json").build;

async function packageWindows() {
  if (process.platform !== "win32") throw Error("Build on Windows x64.");
  const compiler = await getMakeNsisPath(toolsets.nsis);
  if (compiler.path.endsWith(".cmd")) {
    process.env.ELECTRON_BUILDER_NSIS_DIR = path.join(
      path.dirname(compiler.path),
      "windows",
    );
  }
  await build({
    targets: Platform.WINDOWS.createTarget("nsis", Arch.x64),
    publish: "never",
  });
}
packageWindows().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
