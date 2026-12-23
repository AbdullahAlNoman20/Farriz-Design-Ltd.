// FILE: src/Components/constants/schema/index.js   registry of every entity (single source for UI + DB docs)
import * as core from "./entities.core";
import * as bd from "./entities.bd";
import * as ops from "./entities.ops";

export const ENTITIES = [
  ...Object.values(core),
  ...Object.values(bd).filter((e) => e && e.key),
  ...Object.values(ops),
].filter((e) => e && e.key && e.sections);

export const ENTITY_BY_KEY = Object.fromEntries(
  ENTITIES.map((e) => [e.key, e]),
);
export const ENTITY_BY_SLUG = Object.fromEntries(
  ENTITIES.map((e) => [e.slug, e]),
);
export const getEntity = (key) => ENTITY_BY_KEY[key];
export const getEntityBySlug = (slug) => ENTITY_BY_SLUG[slug];
export { TNA_TEMPLATE } from "./entities.bd";
export { OF, inh, ORDER_INHERIT_KEYS } from "./orderFields";

// all fields of an entity (flat)
export const allFields = (ent) => ent.sections.flatMap((s) => s.fields);
export const fieldOf = (ent, key) => allFields(ent).find((f) => f.key === key);

// entities that hold an `orderId` (linked sheets)
export const ORDER_LINKED = ENTITIES.filter((e) =>
  allFields(e).some((f) => f.orderLink),
);
