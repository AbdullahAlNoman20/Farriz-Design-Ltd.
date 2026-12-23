# Farriz Design Ltd. Buying House ERP

Front-end for **Farriz Design Ltd.** (US office · Bangladesh office · factory follow-up).
Technical partner: \*\* \*\*.

React 18 · Vite 5 · Tailwind 3 · React Router 6 · react-icons · SheetJS (Excel export). Data is JSON seed + browser `localStorage` today; one switch (`VITE_DATA_MODE=remote`) moves it to a REST backend later.

## Run

```bash
npm install
npm run dev            # http://localhost:5175
npm run build          # production build → dist/
npm run test:smoke     # renders all ~300 routes in jsdom + checks order auto-fill/propagation logic
npm run seed           # re-generate public/data/*.json (from scripts/source: tracker rows, swatches)
npm run check:seed     # validate seed vs schema (unknown columns, broken references)
npm run docs:db        # regenerate docs/DATABASE.md, docs/db-schema.sql, docs/FORMS_AND_DOCUMENTS.md
```

## Demo logins (password `Demo@123`, also clickable on the login page)

| Role               | Email                | Workspace                                                                                               |
| ------------------ | -------------------- | ------------------------------------------------------------------------------------------------------- |
| Management / Admin | admin@farriz.demo    | all 6 workspaces + settings, roles, logs                                                                |
| US Office          | us@farriz.demo       | buyers, inquiries, negotiations, orders, tracker                                                        |
| BD Office          | bd@farriz.demo       | styles, tech pack, BOM, measurement, block pattern, costing, RFQ, samples, TNA, approvals, QC, shipment |
| Factory            | factory@farriz.demo  | requisition, stock, production plan, daily production, inspection                                       |
| Accounts           | accounts@farriz.demo | bank, cash, cheques, vouchers, ledgers, dues, loss/profit                                               |
| HR                 | hr@farriz.demo       | designations, employees, attendance, leave, payroll                                                     |

## What is inside

- **Public portfolio** (`/`) view-only presentation of Farriz Design Ltd. (no cart, no ordering). Copy lives in `src/Components/constants/portfolio.js`.
- **51 forms** generated from one schema (`src/Components/constants/schema/`): list (search, filters, sort, date range, Excel/CSV, print), create/edit (validation, computed fields), detail (document view + change log), print.
- **Order is the single source of truth.** Pick the order in any sheet → every matching field is auto-filled (tag _from order_). Correct the order later → all linked sheets update, local overrides are kept, and a notification says **“was X → now Y”**. Every change is also in _Activity & Change Log_.
- **Order Hub** (`/orders/:id/hub`) – lifecycle stages + every linked sheet + “create linked sheet” shortcuts (pre-filled).
- **Order Tracker** – the Excel CORUS sheet, live (all sample/approval/production/shipment columns, Excel export, A3 landscape print).
- **Technical package**: Tech Pack, BOM, Measurement & Grading sheet (auto-graded sizes), Block Pattern; Costing, Budget, Booking, RFQ + comparison, Sales Contract, BTB LC, Material PO.
- **Printing**: every form prints on the Farriz letterhead (logo, US + BD addresses, contact, signature block, TechOf footer). Extra layouts: Packing List, Commercial Invoice, Shipping Advice, Payslip. Lists and reports print with the letterhead too. Company profile is edited in _Settings → Company Settings_.
- **Notifications**: bell, toast, sound (synthesised, no files), per-user read state, preferences.
- **Roles & permissions** matrix (view / create / edit / delete / print / approve).

## Central places (change once, applies everywhere)

| Need                                                 | File                                                                              |
| ---------------------------------------------------- | --------------------------------------------------------------------------------- |
| Company name, tagline, letterhead seed, tech partner | `src/Components/constants/appConfig.js` (live values: Settings → Company)         |
| Dropdown lists                                       | `src/Components/constants/options.js`                                             |
| Forms, columns, formulas, print titles               | `src/Components/constants/schema/*.js`                                            |
| Which order fields flow to other sheets              | `schema/orderFields.js` (`inh([...])` in each sheet)                              |
| Sidebar / workspaces                                 | `src/Components/constants/modules.js`                                             |
| Role defaults                                        | `src/Components/constants/permissions.js`                                         |
| Data access (local ↔ REST)                           | `src/Components/services/repo.js`                                                 |
| Brand colours                                        | `tailwind.config.js` (green + gold from the Farriz logo, navy + teal from TechOf) |

### Add a new form in 10 lines

```js
// schema/entities.bd.js
export const visits = entity({
  key: "visits",
  slug: "factory-visits",
  module: "bd",
  label: "Factory Visit",
  plural: "Factory Visits",
  icon: "FiMapPin",
  autoNo: { field: "visitNo", prefix: "VIS-", pad: 4 },
  display: (r) => r.visitNo,
  dateField: "date",
  listColumns: ["visitNo", "date", "factoryId", "orderId"],
  filters: ["factoryId"],
  sections: [
    sec("Visit", [
      T("visitNo", "Visit No.", { readOnly: true }),
      orderLink({ required: false }),
      D("date", "Date"),
      R("factoryId", "Factory", "factories"),
      A("notes", "Notes"),
    ]),
  ],
  print: {
    title: "FACTORY VISIT REPORT",
    signatures: ["Visited By", "Approved By"],
  },
});
```

Add it to `modules.js` (sidebar) and run `npm run docs:db` list, form, detail, print, permissions and DB docs appear automatically.

## Design rules followed

No shadows, no gradients (flat colour only), meaningful colours (green = approved/good, amber = waiting, red = problem, teal = info), transitions + hover motion + entrance animations (respecting _reduced motion_), consistent spacing, tabular forms and grids, original React Icons.

## Notes

- Passwords/auth are **demo only** (see `docs/BACKEND_INTEGRATION.md`).
- Company addresses/phones in the seed are placeholders set the real ones in _Settings → Company Settings_.
- Buyer names (CITI TRENDS, RAINBOW, GABES) and all order rows come from the supplied Excel tracker; demo quantities/prices for style 2151X/2152X are placeholders.
- Sample images are tiny thumbnails extracted from the Excel; use _Upload_ to replace them.
