import { afterEach, expect, test } from "bun:test";
import { useTourChecklist } from "../src/checklist";
import { useTourGate } from "../src/gate";
import { useTourHotspots } from "../src/hotspots";

/* With site data blocked (or in some sandboxed iframes) merely reading
 * `localStorage` throws a SecurityError. */
const blocked = () => {
  for (const name of ["localStorage", "sessionStorage"] as const)
    Object.defineProperty(globalThis, name, {
      configurable: true,
      get: () => {
        throw new DOMException("The operation is insecure.", "SecurityError");
      },
    });
};
afterEach(() => {
  Reflect.deleteProperty(globalThis, "localStorage");
  Reflect.deleteProperty(globalThis, "sessionStorage");
});

test("the tour runs, unpersisted, when storage is blocked", () => {
  blocked();
  expect(() => useTourChecklist({ id: "c", items: () => [] })).not.toThrow();
  expect(() => useTourHotspots({ hotspots: () => [] })).not.toThrow();
  const gate = useTourGate();
  expect(gate.stateFor("intro")).toBeDefined();
  expect(() => gate.reset("intro")).not.toThrow();
});
