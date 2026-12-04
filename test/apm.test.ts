import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

const root = process.cwd();
const manifest = parse(readFileSync(resolve(root, "apm.yml"), "utf8")) as {
  name: string;
  version: string;
  dependencies: {
    mcp: Array<{
      name: string;
      registry?: boolean;
      transport: string;
      command?: string;
      args?: string[];
      url?: string;
    }>;
  };
};

describe("APM marketplace package", () => {
  it("parses the manifest and declares the expected local and remote MCP connections", () => {
    expect(manifest.name).toBe("centralmacatuba-mcp");
    expect(manifest.version).toBe("0.1.0");
    expect(manifest.dependencies.mcp).toHaveLength(2);

    const local = manifest.dependencies.mcp.find(({ name }) => name === "centralmacatuba-mcp");
    expect(local).toMatchObject({
      registry: false,
      transport: "stdio",
      command: "npx",
      args: ["--yes", "@centralmacatuba/mcp@0.1.0", "--transport", "stdio"]
    });

    const remote = manifest.dependencies.mcp.find(({ name }) => name === "centralmacatuba-mcp-php");
    expect(remote).toMatchObject({
      registry: false,
      transport: "streamable-http",
      url: "https://mcp.centralmacatuba.qzz.io/mcp"
    });
  });

  it("documents SDK and MCP publication prerequisites and alternative implementations", () => {
    const readme = readFileSync(resolve(root, "README.md"), "utf8");
    const skill = readFileSync(resolve(root, ".apm/skills/centralmacatuba-mcp/SKILL.md"), "utf8");

    for (const content of [readme, skill]) {
      expect(content).toContain("@centralmacatuba/api@0.1.0");
      expect(content).toContain("@centralmacatuba/mcp@0.1.0");
      expect(content).toContain("centralmacatuba-mcp-php");
    }

    expect(skill).toContain("two implementations");
    expect(skill).toContain("implementation-specific output formats");
    expect(readme).toContain("escolha uma por operação");
  });
});
