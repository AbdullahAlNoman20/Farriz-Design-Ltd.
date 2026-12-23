# Backend integration guide (for the server-side developer)

The front-end is finished against a **local data layer**. Nothing in the UI talks to storage directly everything goes through one file:

```
src/Components/services/repo.js        ← list / get / create / update / remove (+ numbering, audit, diff, notifications, order sync)
src/Components/services/dataStore.js   ← LOCAL adapter  (public/data/*.json seed + browser localStorage)
src/Components/services/api.js         ← axios instances (seedApi for /data, remoteApi for the REST backend)
```

## 1. Switching to the real backend

1. Copy `.env.example` → `.env`, set `VITE_DATA_MODE=remote` and `VITE_API_BASE_URL=https://your-api/api`.
2. In `repo.js` only three functions are storage-specific: `ioList`, `ioSave`, `ioRemove`. They already contain the REST calls below.
3. Replace the demo login in `context/AuthContext.jsx` with `POST /auth/login` (JWT). `services/api.js` already adds `Authorization: Bearer <farriz_token>`.
4. Move the rules marked **SERVER** in section 4 to the server (the UI keeps a client copy for instant feedback).

## 2. REST contract (generic CRUD for every form)

`<slug>` is the route slug of the entity (see `docs/FORMS_AND_DOCUMENTS.md`, e.g. `orders`, `tech-packs`, `bom-sheets`, `samples`, `shipments`, `credit-vouchers` …).

| Method   | URL                                                      | Body / result                                                                                 |
| -------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| GET      | `/api/<slug>`                                            | array of records. Suggested query: `?page=&limit=&q=&order_id=&status=&from=&to=`             |
| GET      | `/api/<slug>/:id`                                        | one record                                                                                    |
| POST     | `/api/<slug>`                                            | create → returns the saved record (server sets `id`, auto number, audit columns)              |
| PUT      | `/api/<slug>/:id`                                        | full update → returns the saved record                                                        |
| DELETE   | `/api/<slug>/:id`                                        | 204                                                                                           |
| POST     | `/api/auth/login`                                        | `{email,password}` → `{token,user:{id,name,email,role,department,photo}}`                     |
| GET/PUT  | `/api/roles`                                             | permission matrix (`docs/DATABASE.md` → `role_permissions`)                                   |
| GET/POST | `/api/notifications`, `POST /api/notifications/:id/read` | per-user read state                                                                           |
| GET      | `/api/activity-logs?entity=&record_id=`                  | change history                                                                                |
| GET/PUT  | `/api/company`                                           | letterhead profile                                                                            |
| POST     | `/api/files`                                             | multipart upload → `{name,size,type,url}` (replaces the base64 images/files used in the demo) |

**Record shape:** the JSON used by the UI is exactly what the API should accept/return. Header columns are camelCase (`buyerId`, `styleNo` …); grids are arrays inside the record (`lines`, `items`, `poms` …). Table/column names for SQL are generated in `docs/db-schema.sql` (snake_case). Convert case at the API boundary.

## 3. Database

`npm run docs:db` regenerates:

- `docs/DATABASE.md` – every table, column, type, FK, option list, computed flag
- `docs/db-schema.sql` – MySQL 8 DDL (51 tables + 23 child tables + system tables)

Re-run it whenever a schema file in `src/Components/constants/schema/` changes the schema is the single source of truth for forms, lists, print layouts **and** the database.

## 4. Server-side rules to implement (client already mirrors them)

| #   | Rule                                                                                                                                                                                                                                                                                                                                        | Where it lives in the client                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | **Auto numbers** `ORD-00001`, `TP-00001`, `SHIP-00001` … (`autoNo` in each entity)                                                                                                                                                                                                                                                          | `repo.create` → `utils/idGenerator.nextNumber`                               |
| 2   | **Computed fields** (totals, FOB, balances, grading sizes) – recompute on save                                                                                                                                                                                                                                                              | `utils/schemaUtils.applyComputed` + formulas in the schema                   |
| 3   | **Fill once, appears everywhere** – fields flagged `inherit` are copied from the order when a sheet is linked (`orderId`)                                                                                                                                                                                                                   | `services/sync.applyOrderToValues`                                           |
| 4   | **SERVER – order correction propagation.** When an order field changes: for every linked sheet, if sheet value == old order value (or empty) → set to new value; else keep as local override. Then create ONE notification (`type: "change"`, `changes:[{label,from,to}]`, message lists updated and kept sheets) and one activity-log row. | `services/sync.propagateOrderChange`                                         |
| 5   | **SERVER – diff on every update** – store `changes:[{key,label,from,to}]` in `activity_logs`, notify users who can view the entity                                                                                                                                                                                                          | `utils/diff.diffRecords`, `repo.update`                                      |
| 6   | **Permissions** – role × entity × (view, create, edit, delete, print, approve) must be enforced by the API too                                                                                                                                                                                                                              | `constants/permissions.js`                                                   |
| 7   | **Notification audience** – every role that can `view` the entity + admin; the actor is excluded from toast/sound                                                                                                                                                                                                                           | `services/notify.js`                                                         |
| 8   | **Voucher effects** – bank balance = opening + deposits + credit vouchers(bank) − withdrawals − debit vouchers(bank); cash in hand = adjustments + cash vouchers …                                                                                                                                                                          | `Pages/modules/lib/finance.js` (pure functions, port as SQL views)           |
| 9   | **Party dues** – buyer bill = shipped value + commission invoices; supplier bill = material POs + accessories orders; due = bill − payments; advances kept separate                                                                                                                                                                         | `Pages/modules/lib/finance.js → partyTotals`                                 |
| 10  | **Order Tracker (Excel replica)** – read-only join of orders × samples × approvals × production plans × shipments                                                                                                                                                                                                                           | `Pages/modules/lib/tracker.js` (a SQL view or endpoint `/api/order-tracker`) |

## 5. Real-time notifications

The client pushes notifications through `services/bus.js` (browser event) after each save. With a server, push the same notification object over WebSocket / SSE and call `bus.emit('notification', n)` the bell, toast and sound work unchanged.

## 6. Security checklist for go-live

- Hash passwords (bcrypt/argon2); remove `Demo@123` handling in `AuthContext`.
- Enforce permissions + validation on the server (client validation is only UX).
- Store uploads in object storage; keep only URLs in records.
- CORS allow-list, rate limiting on `/auth/login`, HTTPS only, secure cookies if cookie auth is chosen.
- Replace the `APP_KEY` style secrets none are stored in this front-end.
