import { Command } from "commander";
import { describe, expect, it } from "vitest";
import { buildCompletion } from "./completion";

function fixtureProgram(): Command {
  const program = new Command();
  program.name("catalog").option("--compact", "compact output").version("1.0.0");
  program
    .command("search")
    .description("Search things")
    .option("-k, --kind <kind...>", "Filter by kind")
    .option("--open-source", "Only open source")
    .action(() => {});
  program
    .command("collections")
    .alias("stacks")
    .description("List stacks")
    .action(() => {});
  program
    .command("get")
    .description("Inspect one")
    .argument("<id>")
    .option("--summary", "Concise output")
    .action(() => {});
  // Registered after the fixture commands above, mirroring live registration order.
  program
    .command("completion")
    .description("Print completion script")
    .argument("<shell>")
    .action(() => {});
  return program;
}

describe("buildCompletion", () => {
  const program = fixtureProgram();
  const topLevel = program.commands.map((c) => c.name());

  it.each(["bash", "zsh", "fish"] as const)("includes every top-level command for %s", (shell) => {
    const script = buildCompletion(program, shell);
    for (const name of topLevel) expect(script).toContain(name);
    expect(script).toContain("catalog");
  });

  it("includes aliases and per-command options", () => {
    for (const shell of ["bash", "zsh", "fish"] as const) {
      const script = buildCompletion(program, shell);
      expect(script).toContain("stacks");
      if (shell === "fish") {
        // Fish spells long options as `-l <name>` without the `--` prefix.
        expect(script).toContain("-l kind");
        expect(script).toContain("-l summary");
        expect(script).toContain("-l help");
      } else {
        expect(script).toContain("--kind");
        expect(script).toContain("--summary");
        expect(script).toContain("--help");
      }
    }
    expect(buildCompletion(program, "bash")).toContain("complete -F _catalog catalog");
    expect(buildCompletion(program, "zsh")).toContain("#compdef catalog");
    expect(buildCompletion(program, "zsh")).toContain("compdef _catalog catalog");
    expect(buildCompletion(program, "fish")).toContain("complete -c catalog");
    expect(buildCompletion(program, "fish")).toContain("__fish_seen_subcommand_from search");
  });

  it("reflects commands registered after an earlier generation", () => {
    const before = buildCompletion(program, "bash");
    expect(before).toContain("search");
    const late = new Command();
    late.name("catalog");
    late.command("latecmd").action(() => {});
    expect(buildCompletion(late, "bash")).toContain("latecmd");
    expect(buildCompletion(late, "bash")).not.toContain("search");
  });
});
