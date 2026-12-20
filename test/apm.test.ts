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
    expect(manifest.version).toBe("0.1.1");
    expect(manifest.dependencies.mcp).toHaveLength(2);

    const local = manifest.dependencies.mcp.find(({ name }) => name === "centralmacatuba-mcp");
    expect(local).toMatchObject({
      registry: false,
      transport: "stdio",
      command: "npx",
      args: ["--yes", "--package", "@centralmacatuba/mcp@0.1.1", "centralmacatuba-mcp", "--transport", "stdio"]
    });

    const remote = manifest.dependencies.mcp.find(({ name }) => name === "centralmacatuba-mcp-php");
    expect(remote).toMatchObject({
      registry: false,
      transport: "streamable-http",
      url: "https://mcp.centralmacatuba.qzz.io/mcp"
    });
  });

  it("keeps the 0.1.1 release version in sync across manifests", async () => {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8")) as { version: string };
    const server = JSON.parse(readFileSync(resolve(root, "server.json"), "utf8")) as {
      version: string;
      packages: Array<{ version: string }>;
    };
    const { PACKAGE_VERSION } = await import("../src/version.js");
    // package.json é bumpado pelo Changesets (patch) no PR de versionamento;
    // os demais manifestos já apontam para a versão a publicar, 0.1.1.
    expect(["0.1.0", "0.1.1"]).toContain(pkg.version);
    expect(manifest.version).toBe("0.1.1");
    expect(server.version).toBe("0.1.1");
    expect(server.packages[0]?.version).toBe("0.1.1");
    expect(PACKAGE_VERSION).toBe("0.1.1");
  });

  it("documents the primary executable and its alias", () => {
    const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8")) as { bin: Record<string, string> };
    expect(pkg.bin).toEqual({
      "centralmacatuba-mcp": "./dist/cli.js",
      "cm-mcp": "./dist/cli.js"
    });
  });

  it("documents SDK and MCP publication prerequisites and alternative implementations", () => {
    const readme = readFileSync(resolve(root, "README.md"), "utf8");
    const skill = readFileSync(resolve(root, ".apm/skills/centralmacatuba-mcp/SKILL.md"), "utf8");

    for (const content of [readme, skill]) {
      expect(content).toContain("@centralmacatuba/api@0.1.1");
      expect(content).toContain("@centralmacatuba/mcp@0.1.0");
      expect(content).toContain("centralmacatuba-mcp-php");
    }

    expect(skill).toContain("two implementations");
    expect(skill).toContain("implementation-specific output formats");
    expect(readme).toContain("escolha uma por operação");
    expect(readme).toContain("cm-mcp");
  });
});
