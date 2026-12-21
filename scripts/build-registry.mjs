#!/usr/bin/env node
/**
 * Build standalone registry item JSON files under r/.
 * Each file inlines source content so `npx shadcn@latest add <raw-url>` works
 * from GitHub without a registry server.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = path.join(root, "registry.json");
const outDir = path.join(root, "r");

const registry = JSON.parse(await readFile(registryPath, "utf8"));

if (!Array.isArray(registry.items) || registry.items.length === 0) {
  throw new Error("registry.json must declare a non-empty items array.");
}

await mkdir(outDir, { recursive: true });

for (const item of registry.items) {
  if (!item.name || !item.type) {
    throw new Error("Each registry item needs name and type.");
  }
  if (!Array.isArray(item.files) || item.files.length === 0) {
    throw new Error(`Registry item "${item.name}" has no files.`);
  }

  const files = [];
  for (const file of item.files) {
    if (!file.path || !file.type) {
      throw new Error(`Registry item "${item.name}" has a file missing path or type.`);
    }
    if ((file.type === "registry:file" || file.type === "registry:page") && !file.target) {
      throw new Error(`Registry item "${item.name}" file "${file.path}" needs a target.`);
    }
    const content = await readFile(path.join(root, file.path), "utf8");
    files.push({
      path: file.path,
      content,
      type: file.type,
      ...(file.target ? { target: file.target } : {}),
    });
  }

  const built = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    ...(item.title ? { title: item.title } : {}),
    ...(item.description ? { description: item.description } : {}),
    ...(item.dependencies ? { dependencies: item.dependencies } : {}),
    ...(item.devDependencies ? { devDependencies: item.devDependencies } : {}),
    ...(item.registryDependencies ? { registryDependencies: item.registryDependencies } : {}),
    files,
  };

  const outPath = path.join(outDir, `${item.name}.json`);
  await writeFile(outPath, `${JSON.stringify(built, null, 2)}\n`);
  console.log(`wrote ${path.relative(root, outPath)} (${files.length} files)`);
}
