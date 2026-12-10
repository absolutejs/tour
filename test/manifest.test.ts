import { describe, expect, test } from "bun:test";
import { manifest } from "../src/manifest";
import { Type } from "typebox";

describe("Tour manifest", () => {
  test("is a contract-v2 package with a Vue client recipe", () => {
    expect(manifest.contract).toBe(2);
    expect(manifest.wiring?.[0]?.id).toBe("default");
    expect(manifest.wiring?.[0]?.client?.vue).toBeDefined();
  });

  test("keeps workspace inspection admin-only and read-only", () => {
    const authorization = manifest.tools?.list_tour_anchors?.authorization;

    expect(authorization?.audience).toBe("admin");
    expect(authorization?.approval).toBe("never");
    expect(authorization?.effects).toEqual(["read"]);
    expect(authorization?.requiredScopes).toEqual(["workspace:tour:read"]);
  });

  test("keeps serializable settings separate from host behavior", () => {
    expect(Object.keys(manifest.settings.properties)).toEqual([
      "name",
      "steps",
      "theme",
      "trigger",
    ]);
  });
});

describe("Tour manifest schemas", () => {
  test("builds settings with typebox 1.x", () => {
    expect(Type.IsObject(manifest.settings)).toBe(true);
  });

  test("builds every tool input with typebox 1.x", () => {
    for (const [name, tool] of Object.entries(manifest.tools ?? {})) {
      expect({
        name,
        typebox: Type.IsObject(tool.input) || Type.IsUnion(tool.input),
      }).toEqual({ name, typebox: true });
    }
  });
});
