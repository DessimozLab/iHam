import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import IHam from "../src/components/IHam.vue";
import { datasets } from "./helpers";

// jsdom has no ResizeObserver and no canvas 2D context; the matrix simply isn't drawn.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;
HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext;

const p53 = datasets[1];

async function mountP53(props: Record<string, unknown> = {}) {
  const wrapper = mount(IHam, {
    props: {
      orthoxml: p53.orthoxml,
      speciesTree: p53.tree,
      geneData: p53.geneData,
      queryHog: p53.queryHog,
      ...props,
    },
    attachTo: document.body,
  });
  await settled(wrapper);
  return wrapper;
}

/** wait until data is parsed and rendered (or failed) */
async function settled(wrapper: ReturnType<typeof mount>) {
  await vi.waitUntil(() => wrapper.find(".iham-scroller, .iham-error").exists(), { timeout: 5000 });
  await flushPromises();
  await nextTick();
}

describe("<IHam>", () => {
  it("opens at the requested level and emits loaded / update:level", async () => {
    const w = await mountP53({ level: "Homininae" });
    expect(w.find(".iham-toolbar-level strong").text()).toBe("Homininae");
    expect(w.emitted("loaded")?.[0][0]).toEqual({ species: 108, genes: 130, augmented: true });
    expect(w.emitted("update:level")?.[0]).toEqual(["Homininae"]);
    expect(w.find(".iham-tree-node.is-selected").attributes("aria-label")).toBe("Homininae");
    w.unmount();
  });

  it("falls back to the root for unknown levels", async () => {
    const w = await mountP53({ level: "Nonexistentia" });
    expect(w.find(".iham-toolbar-level strong").text()).toBe("Euteleostomi");
    w.unmount();
  });

  it("changes level on hover unless frozen", async () => {
    const w = await mountP53();
    const node = (name: string) => w.findAll(".iham-tree-node").find((n) => n.attributes("aria-label") === name)!;
    await node("Mammalia").trigger("mouseenter");
    expect(w.find(".iham-toolbar-level strong").text()).toBe("Mammalia");

    await node("Mammalia").trigger("click");
    const freeze = w.findAll(".iham-popover button").find((b) => b.text() === "Freeze at this node")!;
    await freeze.trigger("click");
    await node("Primates").trigger("mouseenter");
    expect(w.find(".iham-toolbar-level strong").text()).toBe("Mammalia");
    expect(w.find(".iham-badge").exists()).toBe(true);

    await w.find(".iham-badge button").trigger("click");
    await node("Primates").trigger("mouseenter");
    expect(w.find(".iham-toolbar-level strong").text()).toBe("Primates");
    w.unmount();
  });

  it("collapses a node into a single row", async () => {
    const w = await mountP53();
    const before = w.findAll(".iham-tree-node.is-leaf").length;
    const primates = w.findAll(".iham-tree-node").find((n) => n.attributes("aria-label") === "Primates")!;
    await primates.trigger("click");
    await w.findAll(".iham-popover button").find((b) => b.text() === "Collapse node")!.trigger("click");
    expect(w.findAll(".iham-tree-node.is-collapsed")).toHaveLength(1);
    expect(w.findAll(".iham-tree-node.is-leaf").length).toBeLessThan(before);
    w.unmount();
  });

  it("shows HOG info with OMA links from the preset", async () => {
    const w = await mountP53({ level: "Mammalia", preset: "oma", baseUrl: "https://omabrowser.org" });
    await w.find(".iham-header-col").trigger("click");
    const pop = w.find(".iham-popover");
    expect(pop.text()).toContain("100.00% species represented");
    const hrefs = pop.findAll("a").map((a) => a.attributes("href"));
    expect(hrefs).toContain("https://omabrowser.org/oma/hog/HOG%3AF0782425/Mammalia/iham/");
    expect(hrefs).toHaveLength(4);
    w.unmount();
  });

  it("has no links without a preset or templates", async () => {
    const w = await mountP53({ level: "Mammalia" });
    await w.find(".iham-header-col").trigger("click");
    expect(w.find(".iham-popover").findAll("a")).toHaveLength(0);
    w.unmount();
  });

  it("emits v-model updates from the toolbar", async () => {
    const w = await mountP53();
    await w.find('.iham-toolbar input[type="number"]').setValue("50");
    expect(w.emitted("update:coverageThreshold")?.at(-1)).toEqual([50]);
    await w.find(".iham-toolbar select").setValue("sequence_length");
    expect(w.emitted("update:colorScheme")?.at(-1)).toEqual(["sequence_length"]);
    expect(w.find(".iham-legend").exists()).toBe(true);
    await w.findAll(".iham-toolbar select").at(-1)!.setValue("hover");
    expect(w.emitted("update:tooltipTrigger")?.at(-1)).toEqual(["hover"]);
    w.unmount();
  });

  it("offers host-defined colour schemes in the toolbar", async () => {
    const w = await mountP53({
      colorSchemes: {
        id_parity: { label: "Even id", value: (g: { id: number }) => g.id % 2 },
        nothing: { label: "No values", field: "no_such_field" },
        nr_exons: null,
      },
      colorScheme: "id_parity",
    });
    const options = w.find(".iham-toolbar select").findAll("option");
    expect(options.map((o) => o.text())).toEqual(["Query genes", "Protein length", "GC content", "Even id"]);
    expect((w.find(".iham-toolbar select").element as HTMLSelectElement).value).toBe("id_parity");
    expect(w.find(".iham-legend").attributes("aria-label")).toBe("Even id from 0 to 1");
    w.unmount();
  });

  it("accepts colour schemes as JSON (the <i-ham> attribute)", async () => {
    const w = await mountP53({
      colorSchemes: JSON.stringify({ len: { label: "Length", field: "sequence_length", domain: [0, 1000] } }),
      colorScheme: "len",
    });
    expect(w.find(".iham-legend").attributes("aria-label")).toBe("Length from 0 to 1000");
    w.unmount();
  });

  it("reports the HOGs hidden by the coverage threshold", async () => {
    const simple = datasets[0];
    const w = mount(IHam, {
      props: { orthoxml: simple.orthoxml, speciesTree: simple.tree, level: "Poaceae" },
      attachTo: document.body,
    });
    await settled(w);
    expect(w.emitted("hogs-hidden")).toBeUndefined(); // nothing hidden at 0%
    await w.setProps({ coverageThreshold: 50 });
    const [info] = w.emitted<[{ level: string; hogs: { index: number; hogId?: string }[] }]>("hogs-hidden")!.at(-1)!;
    expect(info.level).toBe("Poaceae");
    expect(info.hogs.map((h) => h.index)).toEqual([0, 1, 5, 7, 8, 11, 12, 13, 14, 15, 16]);
    expect(info.hogs.every((h) => h.hogId === undefined)).toBe(true); // plain OrthoXML
    expect(w.find(".iham-notice").text()).toContain("11 HOGs hidden");
    w.unmount();
  });

  it("reports the selected node by name, leaf flag and species", async () => {
    const w = await mountP53({ level: "Homininae" });
    const [node] = w.emitted<[Record<string, unknown>]>("node-selected")!.at(-1)!;
    expect(Object.keys(node).sort()).toEqual(["isLeaf", "name", "species"]);
    expect(node).toMatchObject({ name: "Homininae", isLeaf: false });
    w.unmount();
  });

  it("shows the HOGs when only the gene data fails to load", async () => {
    vi.stubGlobal("fetch", async () => new Response("blocked", { status: 403, statusText: "Forbidden" }));
    try {
      const w = await mountP53({ geneData: undefined, geneDataUrl: "https://example.org/hogdata/x/json" });
      expect(w.find(".iham-scroller").exists()).toBe(true);
      expect(w.find(".iham-warning").text()).toContain("403 Forbidden");
      expect(w.emitted("error")).toBeUndefined();
      w.unmount();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("labels the selected internal node once, after all tree nodes", async () => {
    const w = await mountP53({ level: "Primates" });
    const labels = w.findAll(".iham-tree-internal-label");
    expect(labels.map((l) => l.text())).toEqual(["Primates"]);
    expect(w.find(".iham-tree").element.lastElementChild).toBe(labels[0].element);
    // right-aligned without relying on the stylesheet
    expect(labels[0].attributes("text-anchor")).toBe("end");
    w.unmount();
  });

  it("lets the internal label act for its node", async () => {
    const w = await mountP53({ level: "Primates" });
    await w.find(".iham-tree-internal-label").trigger("click");
    expect(w.text()).toContain("Freeze at this node");
    w.unmount();
  });

  it("puts the HOG column markers right above the selected level's rows", async () => {
    const offset = (w: ReturnType<typeof mount>) => {
      const m = /translateY\((\d+)px\)/.exec((w.find(".iham-header-markers").element as SVGElement).style.transform);
      return m ? Number(m[1]) : 0;
    };
    const root = await mountP53({ level: "Euteleostomi" });
    expect(offset(root)).toBe(0);
    root.unmount();

    const w = await mountP53({ level: "Primates" });
    const sc = w.find(".iham-scroller").element as HTMLElement;
    const scrollTo = async (top: number) => {
      sc.scrollTop = top;
      sc.dispatchEvent(new Event("scroll"));
      await nextTick();
    };
    await scrollTo(0);
    const off = offset(w);
    // header is 30px, rows 20px: the markers are centred on a row above the clade
    expect(off).toBeGreaterThan(0);
    expect((off + 15 - 30 - 10) % 20).toBe(0);
    // scrolled past that row: back in the sticky header
    await scrollTo(10);
    expect(offset(w)).toBe(off - 10);
    await scrollTo(off + 100);
    expect(offset(w)).toBe(0);
    w.unmount();
  });

  it("can start with the settings collapsed, keeping the legend visible", async () => {
    const w = await mountP53({ toolbar: "collapsed", colorScheme: "sequence_length" });
    const toggle = w.find(".iham-settings-toggle");
    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(w.find(".iham-toolbar select").exists()).toBe(false);
    expect(w.find(".iham-legend").exists()).toBe(true);
    await toggle.trigger("click");
    expect(toggle.attributes("aria-expanded")).toBe("true");
    expect(w.findAll(".iham-toolbar select")).toHaveLength(2);
    expect(w.findAll(".iham-legend")).toHaveLength(1);
    w.unmount();
  });

  it("can hide the toolbar", async () => {
    const w = await mountP53({ toolbar: "hidden" });
    expect(w.find(".iham-toolbar").exists()).toBe(false);
    w.unmount();
  });

  it("shows a processing message before the (blocking) parse", async () => {
    const w = mount(IHam, { props: { orthoxml: p53.orthoxml, speciesTree: p53.tree } });
    await flushPromises();
    await nextTick();
    expect(w.find(".iham-message").text()).toBe("Processing HOG…");
    await settled(w);
    expect(w.find(".iham-message").exists()).toBe(false);
    w.unmount();
  });

  it("reports load errors", async () => {
    const w = mount(IHam, { props: { orthoxml: "<not-xml", speciesTree: "(A,B)R;" } });
    await settled(w);
    expect(w.find(".iham-error").exists()).toBe(true);
    expect(w.emitted("error")).toBeTruthy();
    w.unmount();
  });
});
