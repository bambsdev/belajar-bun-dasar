import { User } from "@belajar/user/user";
import { describe, it, expect } from "bun:test";

describe("User Package", () => {
  it("should accessed from main package", async () => {
    const user = new User("Ibrohim");
    expect(user.name).toBe("Ibrohim");
  });
});
