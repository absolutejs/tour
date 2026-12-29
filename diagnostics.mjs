// Package-owned offline checks. Only static call metadata is inspected.
const targets = [
  { from: "@absolutejs/tour", name: "useSpotlight" },
  { from: "@absolutejs/tour", name: "useTourChecklist" },
  { from: "@absolutejs/tour", name: "useTourDemo" },
  { from: "@absolutejs/tour", name: "useTourGate" },
  { from: "@absolutejs/tour", name: "useTourHotspots" },
];
function inspect(input, { absent, unknown }) {
  function tour({ api, optionalText, get, methods, errors }) {
    if (api === "useSpotlight") {
      optionalText("mobileQuery");
      if (get("actions") !== absent)
        methods("actions", "register", "registerAll", "resolve");
    } else if (api === "useTourDemo") {
      if (get("demo") === absent)
        errors.add("Provide sample demo data separately from the live getter");
    } else optionalText("storageKey");
    if (get("conditions") !== absent)
      methods("conditions", "register", "registerAll", "resolve");
    if (api === "useSpotlight" || api === "useTourDemo")
      methods("controller", "start", "stop");
  }
  tour(input);
}
export default {
  contract: 1,
  check(context) {
    if (!context.reviewSource)
      return [
        {
          id: "source",
          label: "tour diagnostics",
          status: "skip",
          detail: "Use Doctor 0.147.0 or later for package source checks.",
        },
      ];
    return context.reviewSource(targets, inspect);
  },
};
