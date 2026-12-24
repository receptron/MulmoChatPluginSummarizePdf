import { test } from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadConfigFromFile } from "vite";

const CONFIG_PATH = fileURLToPath(new URL("../vite.config.ts", import.meta.url));
const MANIFEST_URL = new URL("../package.json", import.meta.url);

test("every external import of the build is installed for users", async () => {
  const loaded = await loadConfigFromFile({ command: "build", mode: "production" }, CONFIG_PATH);
  const external = loaded?.config.build?.rollupOptions?.external;
  assert.ok(Array.isArray(external) && external.length > 0, "the build lists its external packages");

  const { dependencies = {}, peerDependencies = {} } = JSON.parse(readFileSync(MANIFEST_URL, "utf8"));
  const installed = new Set([...Object.keys(dependencies), ...Object.keys(peerDependencies)]);
  assert.deepStrictEqual(
    external.filter((name) => !installed.has(String(name))),
    [],
  );
});
