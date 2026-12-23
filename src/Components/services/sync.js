// FILE: src/Components/services/sync.js
// THE "fill once, appears everywhere" engine.
//  • applyOrderToValues(): when a user picks an Order in any sheet, every inheriting field is auto-filled.
//  • propagateOrderChange(): when the Order itself is corrected, every linked sheet that still carries the
//    old value is updated, and a notification states exactly what changed ("was X → now Y"). Sheets whose
//    field was deliberately overridden are NOT touched, but their owners are warned.
import { ORDER_LINKED, allFields } from "../constants/schema";
import { repo } from "./repo";
import { pushNotification, notifyEntityAudience } from "./notify";
import { logActivity } from "./activityLog";

const empty = (v) => v === "" || v === null || v === undefined;

/** fill inheriting fields of `values` from `order`. mode 'fill' → only empty / previously-inherited values. */
export function applyOrderToValues(entity, values, order, prevOrder = null) {
  const out = { ...values };
  const filled = [];
  allFields(entity).forEach((f) => {
    if (!f.inherit) return;
    const src = typeof f.inherit === "string" ? f.inherit : f.key;
    if (empty(order?.[src])) {
      if ((order?._na || []).includes(src) && empty(out[f.key]))
        out._na = Array.from(new Set([...(out._na || []), f.key]));
      return;
    }
    const cur = out[f.key];
    const wasInherited =
      prevOrder &&
      !empty(prevOrder[src]) &&
      String(prevOrder[src]) === String(cur);
    if (empty(cur) || wasInherited) {
      if (String(cur) !== String(order[src])) filled.push(f.key);
      out[f.key] = order[src];
    }
  });
  return { values: out, filled };
}

/** fields on the entity that differ from the order (= local overrides / corrections) */
export function overridesFromOrder(entity, values, order) {
  if (!order) return [];
  return allFields(entity)
    .filter(
      (f) =>
        f.inherit &&
        !empty(values[f.key]) &&
        !empty(order[typeof f.inherit === "string" ? f.inherit : f.key]) &&
        String(values[f.key]) !==
          String(order[typeof f.inherit === "string" ? f.inherit : f.key]),
    )
    .map((f) => f.key);
}

export async function propagateOrderChange(oldOrder, newOrder, changes, user) {
  const changedKeys = new Set(changes.map((c) => c.key));
  const updatedDocs = [];
  const keptDocs = [];
  for (const ent of ORDER_LINKED) {
    const inheritFields = allFields(ent).filter((f) => f.inherit);
    if (!inheritFields.length) continue;
    const rows = (await repo.list(ent.key)).filter(
      (r) => r.orderId === newOrder.id,
    );
    for (const rec of rows) {
      const patch = {};
      let kept = false;
      inheritFields.forEach((f) => {
        const src = typeof f.inherit === "string" ? f.inherit : f.key;
        if (!changedKeys.has(src)) return;
        if (
          empty(rec[f.key]) ||
          String(rec[f.key]) === String(oldOrder[src] ?? "")
        )
          patch[f.key] = newOrder[src] ?? "";
        else kept = true;
      });
      const label = `${ent.label} ${rec[ent.titleField] || ""}`.trim();
      if (Object.keys(patch).length) {
        await repo.rawUpdate(ent.key, rec.id, patch);
        updatedDocs.push(label);
      }
      if (kept) keptDocs.push(label);
    }
  }
  if (updatedDocs.length || keptDocs.length) {
    const head = changes
      .filter(
        (c) => !["totalQty", "totalValue", "avgPrice", "lines"].includes(c.key),
      )
      .slice(0, 4)
      .map((c) => `${c.label}: "${c.from}" → "${c.to}"`)
      .join(" · ");
    const msg = [
      `Order ${newOrder.orderNo} corrected${head ? "   " + head : ""}.`,
      updatedDocs.length
        ? `Auto-updated ${updatedDocs.length} linked sheet(s): ${updatedDocs.slice(0, 6).join(", ")}${updatedDocs.length > 6 ? "…" : ""}.`
        : "",
      keptDocs.length
        ? `Please review (local value kept): ${keptDocs.slice(0, 6).join(", ")}.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");
    pushNotification({
      type: "change",
      title: `Order ${newOrder.orderNo}: linked sheets synchronised`,
      message: msg,
      roles: notifyEntityAudience("orders", ["factory"]),
      link: `/go/orders/${newOrder.id}`,
      entity: "orders",
      recordId: newOrder.id,
      changes,
      actorId: user?.id || "",
    });
    logActivity({
      user,
      action: "synchronised",
      entity: "orders",
      recordId: newOrder.id,
      recordLabel: newOrder.orderNo,
      changes,
      note: `${updatedDocs.length} sheet(s) updated, ${keptDocs.length} kept`,
    });
  }
}
