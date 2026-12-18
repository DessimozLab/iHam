# Migrating from iHam 1 to iHam 2

iHam 2 is a rewrite. It shows the same thing (the same HOG columns, gene order and coverage filter as iHam 1, checked by a test that runs iHam 1's code against iHam 2), but the API is new: instead of the chainable `iHam()` function it is a Vue 3 component, `<IHam>`, and a web component, `<i-ham>`, for any page.

## Do you need to migrate?

No, iHam 1 stays available:

- npm: `iham@1` (`npm install iham@1`, version 1.0.3; the last iHam 1, 1.0.7, is not on npm). From 2.0.0 on, `npm install iham` installs iHam 2.
- `https://dessimozlab.github.io/iHam/iHam.js` and `iHam.css` keep serving iHam 1.
- jsDelivr by tag, e.g. `https://cdn.jsdelivr.net/gh/DessimozLab/iHam@v1.0.7/build/iHam.js`; the `v1` branch has the source.

iHam 1 gets no further development.

## What changes

- **Loading the library.** iHam 1 was a script plus a stylesheet; iHam 2's `<i-ham>` is one script (Vue included, styles inside its shadow root). In a Vue 3 application, import `IHam` from `iham` and `iham/style.css`. See the [README](README.md#usage).
- **Data loading.** iHam 1 needed the OrthoXML, species tree and gene data as strings and objects, so pages fetched them first. iHam 2 takes them directly or as URLs (`orthoxmlUrl`, `speciesTreeUrl`, `geneDataUrl`), loads them itself and shows a loading message and errors. If the gene data fails to load, the HOGs are still shown.
- **Configuration.** Options are properties (attributes on `<i-ham>`), not chained setter calls, and they can change at any time: the viewer updates. There is no separate render call (`iham(div)`).
- **Controls.** iHam 2 has a toolbar with the colour scheme, the coverage threshold, the "N HOGs hidden" notice and the colour legend. Pages that built their own controls for iHam 1 can drop them, or hide the toolbar (`toolbar="hidden"`) and keep driving the viewer through its properties.
- **Large HOGs.** The gene matrix is drawn on a canvas, only the visible part; the viewer scrolls instead of growing to the size of the HOG.
- **Styling.** iHam 1's markup and classes (TnT's `tnt_*`) are gone. Colours and the font are CSS custom properties (`--iham-*`, see [Styling](README.md#styling)).
- **Links to OMA.** iHam 1's `show_oma_link` / `remote_data` hardcoded omabrowser.org. iHam 2 uses URL templates: `preset="oma"` with `baseUrl` gives the OMA links and API lookups; `links` and `api` change single templates.

## Options

| iHam 1 | iHam 2 (property; attribute on `<i-ham>`) |
|---|---|
| `.newick(text)` | `speciesTree` (newick, or now also phyloXML), or `speciesTreeUrl`; `species-tree-url` |
| `.orthoxml(text)` | `orthoxml`, or `orthoxmlUrl`; `orthoxml-url` |
| `.fam_data(array)` | `geneData` (same JSON), or `geneDataUrl`; `gene-data-url` |
| `.augmented_orthoxml(true)` | `augmented`; detected automatically, usually leave it out |
| `.query_hog(id)` | `queryHog`; `query-hog` |
| `.query_gene({id: 12})` | `queryGene: 12`; `query-gene="12"` |
| `.start_opened_at(name)` | `level`; `level`. Also follows the selected level (`v-model:level`) |
| `.coverage_threshold(50)` | `coverageThreshold`; `coverage-threshold` |
| `.gene_colors(fn)` | `colorScheme` for the built-in colourings, `colorSchemes` to add your own (see [Colour schemes](README.md#colour-schemes)), or `geneColors: (gene, id) => color` for full control |
| `.gene_tooltips_on("click" \| "mouseover")` | `tooltipTrigger`: `"click"` \| `"hover"`; `tooltip-trigger` |
| `.show_internal_labels(false)` | `showInternalLabels: false` (property) |
| `.show_oma_link(true)`, `.remote_data(true)` | `preset="oma"`, with `baseUrl` if not on the OMA browser itself |
| `.tree_width(px)` | `treeWidth`; `tree-width` |
| `.board_width(px)` | none: the matrix takes the remaining width and scrolls. Limit the height with `maxHeight` |
| `.label_height(px)` | `rowHeight`; `row-height` |
| `.frozen_node(id)` | methods `freeze(level?)` and `unfreeze()` |
| getters (`iham.fam_data()`, …) | none for the input data. The current level, threshold and colour scheme are on the element (`viewer.level`) or come with `v-model` |

## Events

iHam 1's `.on(name, callback)` becomes `addEventListener` on `<i-ham>` (the payload is `e.detail`) or a Vue listener on `<IHam>` (the payload is the argument). Events don't bubble: listen on the element itself.

| iHam 1 | iHam 2 |
|---|---|
| `node_selected(node)`, a TnT node: `node.node_name()` | `node-selected`: `{name, isLeaf, species}`. For just the level name, `update:level` |
| `hogs_removed(indices)`, after every update | `hogs-hidden`: `{level, hogs: [{index, hogId?}]}`, only when the hidden HOGs change; `hogId` with augmented OrthoXML |
| `updating`, `updated` | none: updates are immediate. `loaded` when the data is parsed, `error` if loading fails |
| (none) | `update:coverageThreshold`, `update:colorScheme`, `update:tooltipTrigger` when the toolbar changes them |

## Example

iHam 1, as in the OMA browser:

```html
<link rel="stylesheet" href="https://dessimozlab.github.io/iHam/iHam.css" />
<script src="https://dessimozlab.github.io/iHam/iHam.js"></script>
<div id="hogvis"></div>
<script>
  $.when(
    $.ajax({ url: "/oma/hog/HOG:F0782425.2c.7a/orthoxml/augmented/" }),
    $.ajax({ url: "/All/speciestree.nwk" }),
    $.ajax({ url: "/oma/hogdata/HUMAN31534/json", dataType: "text" }),
  ).then(function (orthoxml, tree, famData) {
    const iham = iHam()
      .newick(tree[0])
      .orthoxml(orthoxml[0])
      .fam_data(JSON.parse(famData[0]))
      .augmented_orthoxml(true)
      .query_hog("HOG:F0782425.2c.7a_207598")
      .start_opened_at("Homininae")
      .show_oma_link(true)
      .remote_data(true)
      .tree_width(330)
      .board_width(530)
      .on("node_selected", (node) => (document.getElementById("level").textContent = node.node_name()))
      .on("hogs_removed", (hogs) => (document.getElementById("alert").hidden = !hogs.length));
    iham(document.getElementById("hogvis"));
  });
</script>
```

iHam 2:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/iham@2/dist/element/iham-element.js"></script>
<i-ham
  id="hogvis"
  orthoxml-url="/oma/hog/HOG:F0782425.2c.7a/orthoxml/augmented/"
  species-tree-url="/All/speciestree.nwk"
  gene-data-url="/oma/hogdata/HUMAN31534/json"
  query-hog="HOG:F0782425.2c.7a_207598"
  level="Homininae"
  preset="oma"
></i-ham>
<script>
  document.getElementById("hogvis").addEventListener("update:level", (e) => {
    document.getElementById("level").textContent = e.detail;
  });
</script>
```

The "HOGs hidden" alert, the colour menu and the loading spinner are part of the toolbar, so the page no longer needs its own.
