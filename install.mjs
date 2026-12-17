// Copyright (c) 2026 Ngentiq LLC. All rights reserved.

// Installs ngentiq-second-brain into Antigravity, Codex, or Grok Build (Cursor).
// Usage: node install.mjs <antigravity|codex|grok|cursor> [--global | --project <dir>]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const USAGE = "node install.mjs <antigravity|codex|grok|cursor> [--global | --project <dir>]";

function resolvePluginRoot() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  if (fs.existsSync(path.join(here, "plugin.json"))) return here;
  const nested = path.join(here, "..", "plugin");
  if (fs.existsSync(path.join(nested, "plugin.json"))) return path.resolve(nested);
  throw new Error(`plugin.json not found in ${here}`);
}

function readJsonOrDefault(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function linkSkill(source, target) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (fs.existsSync(target) || fs.lstatSync(target, { throwIfNoEntry: false })) {
    fs.rmSync(target, { recursive: true, force: true });
  }
  try {
    fs.symlinkSync(source, target, "dir");
  } catch {
    fs.cpSync(source, target, { recursive: true });
  }
}

function listSkillDirs(pluginRoot) {
  const skillsRoot = path.join(pluginRoot, "skills");
  if (!fs.existsSync(skillsRoot)) return [];
  return fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(skillsRoot, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
}

function installAntigravity(pluginRoot, scopeDir) {
  const configFile = path.join(scopeDir, "plugins.json");
  const config = readJsonOrDefault(configFile, { entries: [] });
  if (!Array.isArray(config.entries)) config.entries = [];
  const parentDir = path.dirname(pluginRoot);
  const pluginDirName = path.basename(pluginRoot);
  const exists = config.entries.some(
    (entry) =>
      entry &&
      entry.path === parentDir &&
      Array.isArray(entry.include_only) &&
      entry.include_only.includes(pluginDirName),
  );
  if (!exists) {
    config.entries.push({ path: parentDir, include_only: [pluginDirName] });
    writeJson(configFile, config);
  }
  return [`Registered plugin in ${configFile}`];
}

function installSkills(pluginRoot, skillsDest) {
  const skills = listSkillDirs(pluginRoot);
  for (const name of skills) {
    linkSkill(path.join(pluginRoot, "skills", name), path.join(skillsDest, name));
  }
  return [`Installed ${skills.length} skill(s) into ${skillsDest}`];
}

function parseArgs(argv) {
  const client = argv[0]?.toLowerCase();
  if (!client || client.startsWith("-")) {
    throw new Error(`Missing client name. Usage: ${USAGE}`);
  }
  let isGlobal = false;
  let projectDir = process.cwd();
  for (let i = 1; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--global") {
      isGlobal = true;
    } else if (arg === "--project") {
      const value = argv[i + 1];
      if (!value || value.startsWith("-")) throw new Error(`--project requires a directory. Usage: ${USAGE}`);
      projectDir = path.resolve(value);
      i += 1;
    } else {
      throw new Error(`Unknown argument ${arg}. Usage: ${USAGE}`);
    }
  }
  return { client, isGlobal, projectDir };
}

try {
  const { client, isGlobal, projectDir } = parseArgs(process.argv.slice(2));
  const pluginRoot = resolvePluginRoot();
  const homeDir = process.env.HOME || os.homedir();
  let notes;
  if (client === "antigravity") {
    const scopeDir = isGlobal ? path.join(homeDir, ".gemini", "config") : path.join(projectDir, ".agents");
    notes = installAntigravity(pluginRoot, scopeDir);
  } else if (client === "codex") {
    const skillsDest = isGlobal ? path.join(homeDir, ".codex", "skills") : path.join(projectDir, ".agents", "skills");
    notes = installSkills(pluginRoot, skillsDest);
  } else if (client === "grok" || client === "grok-build" || client === "cursor") {
    const skillsDest = isGlobal ? path.join(homeDir, ".cursor", "skills") : path.join(projectDir, ".cursor", "skills");
    notes = installSkills(pluginRoot, skillsDest);
  } else {
    throw new Error(`Unsupported client "${client}". Usage: ${USAGE}`);
  }
  for (const line of notes) console.log(line);
} catch (err) {
  console.error(`ERROR: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(2);
}
