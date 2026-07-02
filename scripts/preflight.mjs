#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const args = new Set(process.argv.slice(2));
const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

const strictEnv = args.has("--strict-env") || process.env.PREFLIGHT_STRICT_ENV === "true";
const skipAudit = args.has("--skip-audit");
const skipBuild = args.has("--skip-build");
const skipE2e = args.has("--skip-e2e");
const skipEnv = args.has("--skip-env");
const skipTests = args.has("--skip-tests");

function hasValue(value) {
  return Boolean(value?.trim());
}

function isEmailAddress(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function parseVersion(version) {
  return version.split(".").map((part) => Number.parseInt(part, 10));
}

function isCurrentNodeSupported() {
  const required = packageJson.engines?.node?.match(/>=\s*(\d+\.\d+\.\d+)/)?.[1];

  if (!required) return true;

  const currentParts = parseVersion(process.versions.node);
  const requiredParts = parseVersion(required);

  for (let index = 0; index < requiredParts.length; index += 1) {
    const current = currentParts[index] ?? 0;
    const expected = requiredParts[index] ?? 0;

    if (current > expected) return true;
    if (current < expected) return false;
  }

  return true;
}

function validateEnvironment() {
  const errors = [];
  const warnings = [];
  const addMissing = (name, required = strictEnv) => {
    if (hasValue(process.env[name])) return;

    const message = `${name} 未配置`;
    if (required) errors.push(message);
    else warnings.push(message);
  };

  if (!isCurrentNodeSupported()) {
    errors.push(`Node.js ${process.versions.node} 低于 package.json 要求 ${packageJson.engines?.node}`);
  }

  addMissing("NEXT_PUBLIC_SITE_URL", false);
  addMissing("RESEND_API_KEY");
  addMissing("RESEND_FROM_EMAIL");
  addMissing("CONTACT_ALLOWED_ORIGINS");
  addMissing("UPSTASH_REDIS_REST_URL");
  addMissing("UPSTASH_REDIS_REST_TOKEN");

  if (hasValue(process.env.RESEND_FROM_EMAIL) && !isEmailAddress(process.env.RESEND_FROM_EMAIL)) {
    errors.push("RESEND_FROM_EMAIL 不是有效邮箱");
  }

  if (hasValue(process.env.NEXT_PUBLIC_SITE_URL) && !isUrl(process.env.NEXT_PUBLIC_SITE_URL)) {
    errors.push("NEXT_PUBLIC_SITE_URL 不是有效 URL");
  }

  if (hasValue(process.env.CONTACT_ALLOWED_ORIGINS)) {
    const origins = process.env.CONTACT_ALLOWED_ORIGINS.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);

    if (origins.length === 0 || origins.some((origin) => !isUrl(origin))) {
      errors.push("CONTACT_ALLOWED_ORIGINS 必须是逗号分隔的 http/https URL");
    }
  }

  const hasTurnstileSiteKey = hasValue(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const hasTurnstileSecretKey = hasValue(process.env.TURNSTILE_SECRET_KEY);

  if (hasTurnstileSiteKey !== hasTurnstileSecretKey) {
    errors.push("NEXT_PUBLIC_TURNSTILE_SITE_KEY 和 TURNSTILE_SECRET_KEY 必须成对配置");
  }

  if (!hasValue(process.env.CONTACT_RATE_LIMIT_KEY_SALT)) {
    warnings.push("CONTACT_RATE_LIMIT_KEY_SALT 未配置，建议生产环境配置独立盐值");
  }

  if (process.env.CONTACT_REQUIRE_FORM_HEADER !== "true") {
    warnings.push("CONTACT_REQUIRE_FORM_HEADER 建议在生产环境设为 true");
  }

  return { errors, warnings };
}

function getSpawnConfig(command, commandArgs) {
  if (process.platform !== "win32") {
    return {
      executable: command,
      args: commandArgs,
      shell: false,
    };
  }

  return {
    executable: [command, ...commandArgs].join(" "),
    args: [],
    shell: true,
  };
}

function runCommand(label, command, commandArgs, extraEnv = {}) {
  console.log(`\n> ${label}`);
  const spawnConfig = getSpawnConfig(command, commandArgs);
  const result = spawnSync(spawnConfig.executable, spawnConfig.args, {
    env: {
      ...process.env,
      ...extraEnv,
    },
    shell: spawnConfig.shell,
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`${label} 失败，退出码 ${result.status ?? "unknown"}`);
  }
}

if (!skipEnv) {
  const envResult = validateEnvironment();

  for (const warning of envResult.warnings) {
    console.warn(`警告：${warning}`);
  }

  if (envResult.errors.length > 0) {
    console.error("\n上线配置核对失败：");
    for (const error of envResult.errors) {
      console.error(`- ${error}`);
    }
    console.error("\n本地验证可临时加 --skip-env；正式上线不要跳过环境变量核对。");
    process.exit(1);
  }
}

runCommand("Lint", "npm", ["run", "lint"]);
runCommand("Type check", "npm", ["run", "typecheck"]);

if (!skipTests) {
  runCommand("Unit tests", "npm", ["test"]);
}

if (!skipAudit) {
  runCommand("Dependency audit", "npm", ["audit", "--audit-level=moderate", "--registry=https://registry.npmjs.org"]);
}

if (!skipBuild) {
  runCommand("Production build", "npm", ["run", "build"]);
}

if (!skipE2e) {
  runCommand(
    "Production E2E smoke",
    "npm",
    ["run", "test:e2e:smoke", "--", "--project=chromium", "--workers=1"],
    {
      PLAYWRIGHT_EXPECT_STRICT_CSP: "true",
      PLAYWRIGHT_SERVER_COMMAND: process.env.PLAYWRIGHT_SERVER_COMMAND ?? "npm run start -- -p 3000",
      PLAYWRIGHT_SKIP_CONTACT_SUBMIT: "true",
    }
  );
}

console.log("\npreflight 通过。");
