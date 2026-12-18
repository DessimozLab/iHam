import { scaleLinear } from "d3-scale";
import type { GeneData } from "./types";

export const QUERY_COLOR = "#27ae60";
export const DEFAULT_GENE_COLOR = "#95a5a6";
export const MISSING_COLOR = "#d5dbdb";

/**
 * A gene colouring. With `field` or `value` it is numeric: genes are coloured
 * on a linear scale, genes without a (finite) value in MISSING_COLOR. With
 * neither, query genes are highlighted.
 */
export interface ColorSchemeDef {
  /** shown in the toolbar and the legend */
  label: string;
  /** numeric field of the gene data */
  field?: string;
  /** computes the value of a gene (instead of `field`) */
  value?: (gene: GeneData) => number | null | undefined;
  /** scale domain; default: min..max of the values. Values outside are clamped */
  domain?: [number, number];
  /** colours at the start and end of the domain (any CSS colour); default red to blue */
  colors?: [string, string];
}

/** Built-in schemes; numeric ones colour by a field of the gene data. */
export const COLOR_SCHEMES = {
  query: { label: "Query genes" },
  sequence_length: { label: "Protein length", field: "sequence_length" },
  gc_content: { label: "GC content", field: "gc_content" },
  nr_exons: { label: "Number of exons", field: "nr_exons" },
  similarity: { label: "Gene function similarity", field: "similarity" },
} as const satisfies Record<string, ColorSchemeDef>;

export type BuiltinColorScheme = keyof typeof COLOR_SCHEMES;
/** a built-in scheme, or one added with the `colorSchemes` prop */
export type ColorSchemeName = BuiltinColorScheme | (string & {});
/** host-defined schemes, merged over the built-in ones; `null` removes a built-in scheme */
export type ColorSchemes = Record<string, ColorSchemeDef | null>;
export type GeneColorFn = (gene: GeneData | undefined, geneId: number) => string;

export interface ColorScale {
  color: GeneColorFn;
  /** present for numeric schemes */
  legend?: { label: string; domain: [number, number]; colors: [string, string] };
}

const RANGE: [string, string] = ["red", "blue"];

/** the built-in schemes with the host's merged over them, in menu order */
export function mergeSchemes(extra?: ColorSchemes | null): Record<string, ColorSchemeDef> {
  const all: Record<string, ColorSchemeDef | null> = { ...COLOR_SCHEMES, ...extra };
  return Object.fromEntries(Object.entries(all).filter((e): e is [string, ColorSchemeDef] => !!e[1]?.label));
}

const isNumeric = (def: ColorSchemeDef) => !!(def.value || def.field);

function valueOf(def: ColorSchemeDef): (gene: GeneData | undefined) => number | undefined {
  return (gene) => {
    if (!gene) return undefined;
    let v: unknown;
    try {
      v = def.value ? def.value(gene) : gene[def.field!];
    } catch {
      return undefined;
    }
    return typeof v === "number" && Number.isFinite(v) ? v : undefined;
  };
}

/** names of the schemes to offer: the query scheme, and numeric ones for which at least one gene has a value */
export function availableSchemes(schemes: Record<string, ColorSchemeDef>, geneData: Iterable<GeneData>): string[] {
  const genes = [...geneData];
  return Object.entries(schemes)
    .filter(([, def]) => {
      if (!isNumeric(def)) return true;
      const value = valueOf(def);
      return genes.some((g) => value(g) !== undefined);
    })
    .map(([name]) => name);
}

/** the colouring of a scheme (an unknown scheme highlights query genes) */
export function makeColorScale(
  def: ColorSchemeDef | undefined,
  geneData: Iterable<GeneData>,
  isQuery: (geneId: number) => boolean,
): ColorScale {
  if (!def || !isNumeric(def)) {
    return { color: (_g, id) => (isQuery(id) ? QUERY_COLOR : DEFAULT_GENE_COLOR) };
  }
  const value = valueOf(def);
  let domain = def.domain;
  if (!domain) {
    const values = [...geneData].map(value).filter((v): v is number => v !== undefined);
    const lo = Math.min(...values);
    const hi = Math.max(...values);
    domain = values.length ? [lo, hi] : [0, 1];
  }
  if (domain[1] === domain[0]) domain = [domain[0], domain[0] + 1];
  const colors = def.colors ?? RANGE;
  const scale = scaleLinear<string>().domain(domain).range(colors).clamp(true);
  return {
    color: (gene) => {
      const v = value(gene);
      return v === undefined ? MISSING_COLOR : scale(v);
    },
    legend: { label: def.label, domain, colors },
  };
}

export function legendTicks(domain: [number, number], count = 6): number[] {
  return scaleLinear().domain(domain).ticks(count);
}
