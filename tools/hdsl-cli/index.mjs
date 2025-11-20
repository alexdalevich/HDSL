#!/usr/bin/env node
import { readFileSync, statSync, readdirSync, writeFileSync } from "fs";
import path from "path";
import { Command } from "commander";
import chalk from "chalk";

const REQUIRED_SECTIONS = [
  "AUTHOR",
  "PRJ",
  "SCOPE",
  "CONSTRAINTS",
  "ARC",
  "SUPABASE",
  "MOD",
  "FILE_STRUCTURE",
  "PRIORITY",
  "USER_STORY",
  "TEST"
];

const REQUIRED_PRJ_FIELDS = ["*#name", "*#type", "*#stack", "*#desc"];
const REQUIRED_SUPABASE_FIELDS = ["*#project_ref", "*#schemas", "*#env_vars"];
const SECTION_PREFIX = "\u00A7";

const program = new Command();

program
  .name("hdsl")
  .description("Hyper-Dense Specification Language toolkit")
  .version("0.2.0");

function collectTargets(target) {
  const resolved = path.resolve(process.cwd(), target);
  const stats = statSync(resolved);
  if (stats.isDirectory()) {
    return readdirSync(resolved, { withFileTypes: true }).flatMap((entry) => {
      const entryPath = path.join(resolved, entry.name);
      if (entry.isDirectory()) {
        return collectTargets(entryPath);
      }
      return entry.name.endsWith(".hdsl") ? [entryPath] : [];
    });
  }
  return [resolved];
}

function extractSection(text, section) {
  const regex = new RegExp(
    `${SECTION_PREFIX}${section}[\\s\\S]*?(?=${SECTION_PREFIX}|$)`,
    "i"
  );
  const match = text.match(regex);
  return match ? match[0] : "";
}

function listSections(content) {
  const pattern = new RegExp(`${SECTION_PREFIX}([A-Z_]+)`, "g");
  return Array.from(content.matchAll(pattern)).map((m) => m[1]);
}

function validateFile(filePath) {
  const content = readFileSync(filePath, "utf-8");
  const result = { errors: [], warnings: [] };

  const sections = listSections(content);
  const missingSections = REQUIRED_SECTIONS.filter((s) => !sections.includes(s));
  missingSections.forEach((section) =>
    result.errors.push(`Missing required section ${SECTION_PREFIX}${section}`)
  );

  const prjSection = extractSection(content, "PRJ");
  REQUIRED_PRJ_FIELDS.forEach((field) => {
    if (!prjSection.includes(field)) {
      result.errors.push(`${SECTION_PREFIX}PRJ must include ${field}`);
    }
  });

  const supabaseSection = extractSection(content, "SUPABASE");
  if (!supabaseSection) {
    result.errors.push(`${SECTION_PREFIX}SUPABASE must be defined for production specs`);
  } else {
    REQUIRED_SUPABASE_FIELDS.forEach((field) => {
      if (!supabaseSection.includes(field)) {
        result.errors.push(`${SECTION_PREFIX}SUPABASE must include ${field}`);
      }
    });
  }

  const modSection = extractSection(content, "MOD");
  const hasStrictModel = /@\w+\s+\[STRICT\]/.test(modSection);
  if (!hasStrictModel) {
    result.errors.push(`${SECTION_PREFIX}MOD must define at least one STRICT model`);
  }
  if (!/\*#id::/.test(modSection)) {
    result.warnings.push(`${SECTION_PREFIX}MOD should define an id field with *#id::`);
  }

  const prioritySection = extractSection(content, "PRIORITY");
  if (!/\*!P0:/.test(prioritySection)) {
    result.errors.push(`${SECTION_PREFIX}PRIORITY must declare a *!P0 list`);
  }
  if (!/!P1:/.test(prioritySection) || !/!P2:/.test(prioritySection)) {
    result.warnings.push(
      `${SECTION_PREFIX}PRIORITY should declare both !P1 and !P2 lists`
    );
  }

  const userStorySection = extractSection(content, "USER_STORY");
  if (!/\*#story_\d+=/.test(userStorySection)) {
    result.errors.push(`${SECTION_PREFIX}USER_STORY must define at least one *#story entry`);
  }
  if (!/\*#api_dependencies=/.test(userStorySection)) {
    result.warnings.push(`${SECTION_PREFIX}USER_STORY should map *#api_dependencies`);
  }

  const testSection = extractSection(content, "TEST");
  if (!/#scenario_\d+=/.test(testSection)) {
    result.errors.push(`${SECTION_PREFIX}TEST must include at least one scenario`);
  }

  if (
    supabaseSection &&
    (!/SUPABASE_URL/.test(supabaseSection) ||
      !/SUPABASE_SERVICE_ROLE_KEY/.test(supabaseSection))
  ) {
    result.warnings.push(
      `${SECTION_PREFIX}SUPABASE *#env_vars should include SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY`
    );
  }

  return result;
}

function buildStats(filePath) {
  const content = readFileSync(filePath, "utf-8");
  const sections = listSections(content);
  const modMatches = Array.from(
    extractSection(content, "MOD").matchAll(/@([\w]+)\s+\[(STRICT|FLEXIBLE|OPTIONAL)\]/g)
  );
  const apiCount = (
    extractSection(content, "API_DETAIL").match(/#endpoint=`/g) || []
  ).length;
  const workflowCount = (
    extractSection(content, "DATA_FLOW").match(/@/g) || []
  ).length;

  return {
    file: path.relative(process.cwd(), filePath),
    sectionCount: sections.length,
    sections: [...new Set(sections)],
    models: modMatches.length,
    strictModels: modMatches.filter(([, , tier]) => tier === "STRICT").length,
    apiEndpoints: apiCount,
    workflows: workflowCount,
    lastUpdated: statSync(filePath).mtime.toISOString()
  };
}

function writeReport(reportPath, payload) {
  writeFileSync(reportPath, JSON.stringify(payload, null, 2), "utf-8");
  console.log(chalk.gray(`Report written to ${reportPath}`));
}

function handleValidate(target = "templates", options) {
  let targets;
  try {
    targets = collectTargets(target);
  } catch (err) {
    console.error(chalk.red(`Unable to read target ${target}: ${err.message}`));
    process.exit(1);
  }

  if (!targets.length) {
    console.error(chalk.red("No .hdsl files found"));
    process.exit(1);
  }

  const results = targets.map((file) => ({
    file: path.relative(process.cwd(), file),
    ...validateFile(file)
  }));

  const hasErrors = results.some((r) => r.errors.length > 0);

  if (options.format === "json") {
    console.log(JSON.stringify({ results }, null, 2));
  } else {
    results.forEach((result) => {
      if (result.errors.length === 0 && result.warnings.length === 0) {
        console.log(chalk.green(`✔ ${result.file} — OK`));
        return;
      }
      console.log(chalk.cyan(`\nResults for ${result.file}:`));
      result.errors.forEach((err) => console.log(chalk.red(`  ✖ ${err}`)));
      result.warnings.forEach((warn) => console.log(chalk.yellow(`  ⚠ ${warn}`)));
    });
  }

  if (options.report) {
    writeReport(options.report, { results });
  }

  process.exit(hasErrors ? 1 : 0);
}

function handleStats(target = ".", options) {
  let targets;
  try {
    targets = collectTargets(target);
  } catch (err) {
    console.error(chalk.red(`Unable to read target ${target}: ${err.message}`));
    process.exit(1);
  }

  if (!targets.length) {
    console.error(chalk.red("No .hdsl files found"));
    process.exit(1);
  }

  const stats = targets.map((file) => buildStats(file));
  const aggregate = {
    files: stats.length,
    uniqueSections: [...new Set(stats.flatMap((s) => s.sections))].length,
    models: stats.reduce((acc, s) => acc + s.models, 0),
    strictModels: stats.reduce((acc, s) => acc + s.strictModels, 0),
    apiEndpoints: stats.reduce((acc, s) => acc + s.apiEndpoints, 0),
    workflows: stats.reduce((acc, s) => acc + s.workflows, 0)
  };

  if (options.format === "json") {
    console.log(JSON.stringify({ aggregate, stats }, null, 2));
  } else {
    console.log(chalk.bold("\nHDSL Statistics"));
    console.log(`Files: ${aggregate.files}`);
    console.log(`Unique sections: ${aggregate.uniqueSections}`);
    console.log(`Models: ${aggregate.models} (${aggregate.strictModels} strict)`);
    console.log(`API endpoints: ${aggregate.apiEndpoints}`);
    console.log(`Workflows: ${aggregate.workflows}`);
  }

  if (options.report) {
    writeReport(options.report, { aggregate, stats });
  }
}

function handleAudit(target = ".", options) {
  let targets;
  try {
    targets = collectTargets(target);
  } catch (err) {
    console.error(chalk.red(`Unable to read target ${target}: ${err.message}`));
    process.exit(1);
  }

  if (!targets.length) {
    console.error(chalk.red("No .hdsl files found"));
    process.exit(1);
  }

  const audits = targets.map((file) => {
    const content = readFileSync(file, "utf-8");
    const historySection = extractSection(content, "HISTORY");
    const observabilitySection = extractSection(content, "OBSERVABILITY");
    const supabaseSection = extractSection(content, "SUPABASE");
    const findings = [];

    if (!historySection) {
      findings.push(`Missing ${SECTION_PREFIX}HISTORY — add version tracking`);
    }
    if (!observabilitySection) {
      findings.push(`Missing ${SECTION_PREFIX}OBSERVABILITY — define logs/alerts`);
    }
    if (supabaseSection && !/SUPABASE_SERVICE_ROLE_KEY/.test(supabaseSection)) {
      findings.push(`${SECTION_PREFIX}SUPABASE env vars missing SUPABASE_SERVICE_ROLE_KEY`);
    }
    if (/Payments/.test(content) && !/Stripe/.test(content)) {
      findings.push(
        "Payments mentioned but Stripe integration not documented — update §INTEGRATION"
      );
    }

    return {
      file: path.relative(process.cwd(), file),
      findings
    };
  });

  if (options.format === "json") {
    console.log(JSON.stringify({ audits }, null, 2));
  } else {
    audits.forEach((audit) => {
      if (audit.findings.length === 0) {
        console.log(chalk.green(`✔ ${audit.file} — audit clean`));
        return;
      }
      console.log(chalk.cyan(`\nAudit for ${audit.file}:`));
      audit.findings.forEach((finding) =>
        console.log(chalk.magenta(`  • ${finding}`))
      );
    });
  }

  if (options.report) {
    writeReport(options.report, { audits });
  }

  const hasFindings = audits.some((a) => a.findings.length > 0);
  process.exit(hasFindings ? 1 : 0);
}

program
  .command("validate [target]")
  .description("Validate HDSL specs (default: templates)")
  .option("-r, --report <path>", "Write report to JSON file")
  .option("-f, --format <mode>", "Output format (text|json)", "text")
  .action((target, options) => handleValidate(target || "templates", options));

program
  .command("stats [target]")
  .description("Gather repository-wide HDSL stats")
  .option("-r, --report <path>", "Write report to JSON file")
  .option("-f, --format <mode>", "Output format (text|json)", "text")
  .action((target, options) => handleStats(target || ".", options));

program
  .command("audit [target]")
  .description("Audit specs for operational readiness")
  .option("-r, --report <path>", "Write report to JSON file")
  .option("-f, --format <mode>", "Output format (text|json)", "text")
  .action((target, options) => handleAudit(target || ".", options));

program.parse();
