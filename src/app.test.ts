import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("Task 0 baseline setup", () => {
  it("pins Node 26 in .nvmrc", () => {
    const nvmrc = fs.readFileSync(path.resolve(".nvmrc"), "utf8").trim();
    expect(nvmrc).toBe("26");
  });
});
