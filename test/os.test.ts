import * as os from "node:os";
import { describe, it, expect } from "bun:test";

describe("Nodejs API", () => {
  it("should support os", async () => {
    const arch = os.arch();
    expect(arch).toBe("x64");
    const type = os.type();
    expect(type).toBe("Windows_NT");
  });
});
