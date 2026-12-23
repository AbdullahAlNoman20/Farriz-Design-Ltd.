# Database design (generated)

_Generated from `src/Components/constants/schema` do not edit by hand. Run `npm run docs:db` after changing a schema._

Every table also has: `id` (PK, VARCHAR 40), `created_at`, `updated_at`, `created_by`, `created_by_name`, `updated_by`, `updated_by_name`.

**Fields marked _computed_** are derived by formulas in the UI. A backend should recompute them on save (formulas are in the schema files) the column is stored so reports stay fast.

**Order inheritance:** columns marked _inherits from order_ are copied from `orders` when a sheet is linked to an order (`order_id`). When the order is corrected the backend must (1) update every linked sheet whose value still equals the old order value, (2) keep local overrides, (3) write one notification: "was → now". See `docs/BACKEND_INTEGRATION.md`.

## Accessory List `accessories`

_Module: Master data · REST: `/accessories`_

| Column        | Type          | Rules / notes                                                                                        |
| ------------- | ------------- | ---------------------------------------------------------------------------------------------------- |
| `name`        | VARCHAR(255)  | Accessory Name required                                                                              |
| `category`    | VARCHAR(80)   | Category one of: Label, Button, Zipper, Hang Tag, Poly Bag, Carton, Hardware, Thread, Sticker, Other |
| `unit_id`     | VARCHAR(40)   | Unit FK → units                                                                                      |
| `price`       | DECIMAL(18,2) | Unit Price                                                                                           |
| `status`      | VARCHAR(80)   | Status one of: Active, Inactive; default "Active"                                                    |
| `description` | TEXT          | Description                                                                                          |

## Buyers `buyers`

_Module: Master data · REST: `/buyers` · number: `code` = BYR-001…_

| Column                 | Type          | Rules / notes                                                                                                                                                                                   |
| ---------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`                 | VARCHAR(255)  | Buyer Code                                                                                                                                                                                      |
| `name`                 | VARCHAR(255)  | Buyer / Company Name required                                                                                                                                                                   |
| `brand`                | VARCHAR(255)  | Brands / Labels                                                                                                                                                                                 |
| `country`              | VARCHAR(80)   | Country one of: United States, Canada, United Kingdom, Germany, France, Spain, Italy, Netherlands, United Arab Emirates, Colombia, Mexico, Australia, Bangladesh, India, China, Turkey, Vietnam |
| `city`                 | VARCHAR(255)  | City                                                                                                                                                                                            |
| `address`              | TEXT          | Address                                                                                                                                                                                         |
| `logo`                 | MEDIUMTEXT    | Logo                                                                                                                                                                                            |
| `contact_person`       | VARCHAR(255)  | Contact Person                                                                                                                                                                                  |
| `email`                | VARCHAR(254)  | Email                                                                                                                                                                                           |
| `phone`                | VARCHAR(30)   | Phone                                                                                                                                                                                           |
| `us_office_rep`        | VARCHAR(255)  | US Office Representative                                                                                                                                                                        |
| `currency`             | VARCHAR(80)   | Currency one of: USD, BDT, EUR, GBP; default "USD"                                                                                                                                              |
| `payment_terms`        | VARCHAR(80)   | Payment Terms one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60                                                                        |
| `credit_days`          | DECIMAL(18,3) | Credit Days                                                                                                                                                                                     |
| `opening_balance_type` | VARCHAR(80)   | Opening Balance Type one of: Receivable, Payable, Advance                                                                                                                                       |
| `opening_balance`      | DECIMAL(18,2) | Opening Balance                                                                                                                                                                                 |
| `status`               | VARCHAR(80)   | Status one of: Active, Inactive; default "Active"                                                                                                                                               |
| `remarks`              | TEXT          | Remarks                                                                                                                                                                                         |

## Factories `factories`

_Module: Master data · REST: `/factories` · number: `code` = FAC-001…_

| Column               | Type          | Rules / notes                                                                                             |
| -------------------- | ------------- | --------------------------------------------------------------------------------------------------------- |
| `code`               | VARCHAR(255)  | Factory Code                                                                                              |
| `name`               | VARCHAR(255)  | Factory Name required                                                                                     |
| `address`            | TEXT          | Address                                                                                                   |
| `contact_person`     | VARCHAR(255)  | Contact Person                                                                                            |
| `email`              | VARCHAR(254)  | Email                                                                                                     |
| `phone`              | VARCHAR(30)   | Phone                                                                                                     |
| `capacity_per_month` | DECIMAL(18,3) | Capacity (pcs / month)                                                                                    |
| `machines`           | DECIMAL(18,3) | Flat-knit Machines                                                                                        |
| `gauges`             | VARCHAR(255)  | Gauges Available                                                                                          |
| `workers`            | DECIMAL(18,3) | Workers                                                                                                   |
| `lead_time_days`     | DECIMAL(18,3) | Standard Lead Time (days)                                                                                 |
| `moq`                | DECIMAL(18,3) | MOQ (pcs / style)                                                                                         |
| `specialty`          | VARCHAR(255)  | Specialty                                                                                                 |
| `compliance_status`  | VARCHAR(80)   | Compliance Status one of: Compliant, Pending Audit, Corrective Action, Not Audited; default "Not Audited" |
| `certifications`     | VARCHAR(255)  | Certifications / Audits                                                                                   |
| `rating`             | VARCHAR(80)   | Rating (1–5) one of: 1, 2, 3, 4, 5                                                                        |
| `status`             | VARCHAR(80)   | Status one of: Active, Inactive; default "Active"                                                         |
| `bank_details`       | TEXT          | Bank Details                                                                                              |
| `remarks`            | TEXT          | Remarks                                                                                                   |

## Inquiries / Design Briefs `inquiries`

_Module: US Office · REST: `/inquiries` · number: `inquiryNo` = INQ-00001…_

| Column            | Type          | Rules / notes                                                                         |
| ----------------- | ------------- | ------------------------------------------------------------------------------------- |
| `inquiry_no`      | VARCHAR(255)  | Inquiry No.                                                                           |
| `date`            | DATE          | Received Date required                                                                |
| `status`          | VARCHAR(80)   | Status one of: New, Costing, Quoted, Negotiating, Won, Lost, Cancelled; default "New" |
| `buyer_id`        | VARCHAR(40)   | Buyer required; FK → buyers                                                           |
| `brand`           | VARCHAR(255)  | Brand / Label                                                                         |
| `dept`            | VARCHAR(80)   | Department one of: Juniors, Missy, Plus, Girls, Kids, Mens, Womens, Accessories       |
| `season`          | VARCHAR(80)   | Season one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional            |
| `year`            | VARCHAR(80)   | Year one of: 2025, 2026, 2027, 2028                                                   |
| `assigned_to_id`  | VARCHAR(40)   | Assigned BD Merchandiser FK → users                                                   |
| `style_ref`       | VARCHAR(255)  | Buyer Style Ref                                                                       |
| `description`     | TEXT          | Description / Design Brief                                                            |
| `target_price`    | DECIMAL(18,2) | Target Price (per pc)                                                                 |
| `target_qty`      | DECIMAL(18,3) | Target Qty                                                                            |
| `target_delivery` | DATE          | Target Delivery                                                                       |
| `techpack_file`   | JSON          | Tech Pack / Design File {name,size,type,url}                                          |
| `notes`           | TEXT          | Notes                                                                                 |

## Price Negotiation Log `negotiations`

_Module: US Office · REST: `/negotiations` · number: `negNo` = NEG-00001…_

| Column          | Type          | Rules / notes                                                   |
| --------------- | ------------- | --------------------------------------------------------------- |
| `neg_no`        | VARCHAR(255)  | Negotiation No.                                                 |
| `date`          | DATE          | Date required                                                   |
| `inquiry_id`    | VARCHAR(40)   | Inquiry FK → inquiries                                          |
| `order_id`      | VARCHAR(40)   | Order / PO (optional) **FK → orders** (order link); FK → orders |
| `buyer_id`      | VARCHAR(40)   | Buyer required; FK → buyers                                     |
| `style_no`      | VARCHAR(255)  | Style No.                                                       |
| `qty`           | DECIMAL(18,3) | Qty                                                             |
| `our_price`     | DECIMAL(18,2) | Our Latest Price                                                |
| `buyer_counter` | DECIMAL(18,2) | Buyer Counter                                                   |
| `agreed_price`  | DECIMAL(18,2) | Agreed Price                                                    |
| `status`        | VARCHAR(80)   | Status one of: Open, Agreed, Rejected, On Hold; default "Open"  |
| `notes`         | TEXT          | Notes                                                           |

### Child table `negotiations_rounds` Negotiation Rounds

| Column            | Type          | Notes                                    |
| ----------------- | ------------- | ---------------------------------------- |
| `negotiations_id` | VARCHAR(40)   | FK → negotiations.id (ON DELETE CASCADE) |
| `line_no`         | INT           | row order                                |
| `date`            | DATE          | Date                                     |
| `round`           | DECIMAL(18,3) | Round                                    |
| `our_price`       | DECIMAL(18,2) | Our Price                                |
| `buyer_counter`   | DECIMAL(18,2) | Buyer Counter                            |
| `gap`             | DECIMAL(18,2) | Gap _computed_                           |
| `by`              | VARCHAR(255)  | By                                       |
| `notes`           | VARCHAR(255)  | Notes                                    |

## Orders / Buyer PO `orders`

_Module: US Office · REST: `/orders` · number: `orderNo` = ORD-00001…_

| Column                | Type          | Rules / notes                                                                                                            |
| --------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `order_no`            | VARCHAR(255)  | Order No.                                                                                                                |
| `po_no`               | VARCHAR(255)  | Buyer PO No. required                                                                                                    |
| `order_title`         | VARCHAR(255)  | Order Title                                                                                                              |
| `status`              | VARCHAR(80)   | Order Status one of: Draft, Confirmed, In Sampling, In Production, Shipped, Closed, Cancelled; default "Draft"           |
| `buyer_id`            | VARCHAR(40)   | Buyer / Customer required; FK → buyers                                                                                   |
| `brand`               | VARCHAR(255)  | Brand / Label                                                                                                            |
| `dept`                | VARCHAR(80)   | Department one of: Juniors, Missy, Plus, Girls, Kids, Mens, Womens, Accessories                                          |
| `season`              | VARCHAR(80)   | Season one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional                                               |
| `year`                | VARCHAR(80)   | Year one of: 2025, 2026, 2027, 2028                                                                                      |
| `us_merchandiser_id`  | VARCHAR(40)   | US Merchandiser FK → users                                                                                               |
| `bd_merchandiser_id`  | VARCHAR(40)   | BD Merchandiser FK → users                                                                                               |
| `factory_id`          | VARCHAR(40)   | Factory FK → factories                                                                                                   |
| `style_no`            | VARCHAR(255)  | Style No. required                                                                                                       |
| `item_description`    | VARCHAR(255)  | Item Description / Fabrication                                                                                           |
| `content`             | VARCHAR(255)  | Content / Composition                                                                                                    |
| `gauge`               | VARCHAR(80)   | Gauge one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                                                                       |
| `yarn_count`          | VARCHAR(255)  | Yarn Count / Ends                                                                                                        |
| `stitch`              | VARCHAR(255)  | Stitch                                                                                                                   |
| `og_weight`           | VARCHAR(255)  | OG Weight                                                                                                                |
| `gsm`                 | VARCHAR(255)  | GSM                                                                                                                      |
| `fit`                 | VARCHAR(255)  | Fit                                                                                                                      |
| `color_way`           | VARCHAR(255)  | Colour(s)                                                                                                                |
| `pantone`             | VARCHAR(255)  | Pantone                                                                                                                  |
| `size_range`          | VARCHAR(255)  | Size Range                                                                                                               |
| `item_image`          | MEDIUMTEXT    | Item Image / Picture                                                                                                     |
| `currency`            | VARCHAR(80)   | Currency one of: USD, BDT, EUR, GBP; default "USD"                                                                       |
| `incoterm`            | VARCHAR(80)   | Incoterm one of: FOB, CIF, CFR, EXW, FCA, DAP, DDP, CNF; default "FOB"                                                   |
| `payment_mode`        | VARCHAR(80)   | Payment Mode one of: LC, TT, Cash, DP, DA, Open Account                                                                  |
| `payment_terms`       | VARCHAR(80)   | Payment Terms one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60 |
| `bank_account_id`     | VARCHAR(40)   | Bank Account FK → bank_accounts                                                                                          |
| `contract_date`       | DATE          | Contract Date                                                                                                            |
| `expiry_date`         | DATE          | Expiry Date                                                                                                              |
| `negotiation_days`    | DECIMAL(18,3) | Negotiation Period (days) default 15                                                                                     |
| `consignee`           | VARCHAR(255)  | Consignee                                                                                                                |
| `notify_party`        | VARCHAR(255)  | Notify Party                                                                                                             |
| `port_loading`        | VARCHAR(255)  | Port of Loading default "Chattogram, Bangladesh"                                                                         |
| `port_discharge`      | VARCHAR(255)  | Port of Discharge                                                                                                        |
| `shipment_mode`       | VARCHAR(80)   | Shipment Mode one of: Ship (Sea), Air, Sea-Air, Courier, Road                                                            |
| `shipment_date`       | DATE          | Buyer Shipment Date                                                                                                      |
| `factory_ex_date`     | DATE          | Factory Ex-factory Date                                                                                                  |
| `in_hand_date`        | DATE          | In-hand Date (US)                                                                                                        |
| `special_instruction` | TEXT          | Special Instruction                                                                                                      |
| `remarks`             | TEXT          | Remarks                                                                                                                  |
| `total_qty`           | DECIMAL(18,3) | Total Qty _computed_                                                                                                     |
| `total_value`         | DECIMAL(18,2) | Total Value _computed_                                                                                                   |
| `avg_price`           | DECIMAL(18,2) | Average Unit Price _computed_                                                                                            |

### Child table `orders_lines` Style / Colour Lines

| Column       | Type          | Notes                              |
| ------------ | ------------- | ---------------------------------- |
| `orders_id`  | VARCHAR(40)   | FK → orders.id (ON DELETE CASCADE) |
| `line_no`    | INT           | row order                          |
| `style`      | VARCHAR(255)  | Style                              |
| `color`      | VARCHAR(255)  | Colour                             |
| `item`       | VARCHAR(255)  | Item Description                   |
| `ship_date`  | DATE          | Shipment Date                      |
| `qty`        | DECIMAL(18,3) | Qty                                |
| `unit_price` | DECIMAL(18,2) | Unit Price                         |
| `total`      | DECIMAL(18,2) | Total Price _computed_             |

### Child table `orders_sizes` Size Breakdown (optional)

| Column      | Type          | Notes                              |
| ----------- | ------------- | ---------------------------------- |
| `orders_id` | VARCHAR(40)   | FK → orders.id (ON DELETE CASCADE) |
| `line_no`   | INT           | row order                          |
| `style`     | VARCHAR(255)  | Style                              |
| `color`     | VARCHAR(255)  | Colour                             |
| `s_x_s`     | DECIMAL(18,3) | XS                                 |
| `s_s`       | DECIMAL(18,3) | S                                  |
| `s_m`       | DECIMAL(18,3) | M                                  |
| `s_l`       | DECIMAL(18,3) | L                                  |
| `s_x_l`     | DECIMAL(18,3) | XL                                 |
| `s_x_x_l`   | DECIMAL(18,3) | XXL                                |
| `s1_x`      | DECIMAL(18,3) | 1X                                 |
| `s2_x`      | DECIMAL(18,3) | 2X                                 |
| `s3_x`      | DECIMAL(18,3) | 3X                                 |
| `row_total` | DECIMAL(18,3) | Total _computed_                   |

## Suppliers `suppliers`

_Module: Master data · REST: `/suppliers` · number: `code` = SUP-001…_

| Column                 | Type          | Rules / notes                                                                                                                                                                                                         |
| ---------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`                 | VARCHAR(255)  | Supplier Code                                                                                                                                                                                                         |
| `name`                 | VARCHAR(255)  | Supplier Name required                                                                                                                                                                                                |
| `category`             | VARCHAR(80)   | Category one of: Yarn, Trims & Accessories, Labels, Packing, Washing / Dyeing, Printing / Embroidery, Testing Lab, Freight / CNF, Other                                                                               |
| `country`              | VARCHAR(80)   | Country one of: United States, Canada, United Kingdom, Germany, France, Spain, Italy, Netherlands, United Arab Emirates, Colombia, Mexico, Australia, Bangladesh, India, China, Turkey, Vietnam; default "Bangladesh" |
| `address`              | TEXT          | Address                                                                                                                                                                                                               |
| `logo`                 | MEDIUMTEXT    | Logo                                                                                                                                                                                                                  |
| `contact_person`       | VARCHAR(255)  | Contact Person                                                                                                                                                                                                        |
| `email`                | VARCHAR(254)  | Email                                                                                                                                                                                                                 |
| `phone`                | VARCHAR(30)   | Phone                                                                                                                                                                                                                 |
| `payment_terms`        | VARCHAR(80)   | Payment Terms one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60                                                                                              |
| `opening_balance_type` | VARCHAR(80)   | Opening Balance Type one of: Receivable, Payable, Advance                                                                                                                                                             |
| `opening_balance`      | DECIMAL(18,2) | Opening Balance                                                                                                                                                                                                       |
| `status`               | VARCHAR(80)   | Status one of: Active, Inactive; default "Active"                                                                                                                                                                     |
| `remarks`              | TEXT          | Remarks                                                                                                                                                                                                               |

## Units `units`

_Module: Master data · REST: `/units`_

| Column   | Type         | Rules / notes                                     |
| -------- | ------------ | ------------------------------------------------- |
| `name`   | VARCHAR(255) | Unit Name required                                |
| `status` | VARCHAR(80)  | Status one of: Active, Inactive; default "Active" |

## Yarn & Material Library `yarns`

_Module: Master data · REST: `/yarn-library` · number: `code` = YRN-001…_

| Column           | Type          | Rules / notes                                                              |
| ---------------- | ------------- | -------------------------------------------------------------------------- |
| `code`           | VARCHAR(255)  | Code                                                                       |
| `name`           | VARCHAR(255)  | Name / Description                                                         |
| `composition`    | VARCHAR(255)  | Composition required                                                       |
| `recycled`       | BOOLEAN       | Recycled content                                                           |
| `yarn_count`     | VARCHAR(255)  | Yarn Count                                                                 |
| `ply`            | VARCHAR(255)  | Ply                                                                        |
| `gauge_range`    | VARCHAR(255)  | Gauge Range                                                                |
| `color`          | VARCHAR(255)  | Colour                                                                     |
| `swatch`         | MEDIUMTEXT    | Swatch Photo                                                               |
| `supplier_id`    | VARCHAR(40)   | Supplier FK → suppliers                                                    |
| `buyer_ref`      | VARCHAR(255)  | Buyer Reference                                                            |
| `season`         | VARCHAR(80)   | Season one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional |
| `price_per_kg`   | DECIMAL(18,2) | Price / Kg                                                                 |
| `moq`            | DECIMAL(18,3) | MOQ (kg)                                                                   |
| `lead_time_days` | DECIMAL(18,3) | Lead Time (days)                                                           |
| `status`         | VARCHAR(80)   | Status one of: Active, Inactive; default "Active"                          |
| `remarks`        | TEXT          | Remarks                                                                    |

## Accessories Orders `accessories_orders`

_Module: BD Office · REST: `/accessories-orders` · number: `invoiceNo` = AINV-00001…_

| Column         | Type          | Rules / notes                             |
| -------------- | ------------- | ----------------------------------------- |
| `invoice_no`   | VARCHAR(255)  | Invoice No.                               |
| `date`         | DATE          | Date                                      |
| `accessory_id` | VARCHAR(40)   | Accessory required; FK → accessories      |
| `supplier_id`  | VARCHAR(40)   | Party (Supplier) required; FK → suppliers |
| `order_id`     | VARCHAR(40)   | Order (optional) FK → orders              |
| `qty`          | DECIMAL(18,3) | Quantity required                         |
| `unit_price`   | DECIMAL(18,2) | Unit Price                                |
| `ttl_amount`   | DECIMAL(18,2) | TTL Amount _computed_                     |

## Block Patterns `block_patterns`

_Module: BD Office · REST: `/block-patterns` · number: `bpNo` = BP-00001…_

| Column              | Type          | Rules / notes                                                                                     |
| ------------------- | ------------- | ------------------------------------------------------------------------------------------------- |
| `bp_no`             | VARCHAR(255)  | Pattern No.                                                                                       |
| `order_id`          | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                    |
| `version`           | VARCHAR(255)  | Version default "V1"                                                                              |
| `date`              | DATE          | Date                                                                                              |
| `status`            | VARCHAR(80)   | Status one of: Draft, In CAD, Approved, Revised; default "Draft"                                  |
| `pattern_maker`     | VARCHAR(255)  | Pattern Maker                                                                                     |
| `cad_file`          | VARCHAR(255)  | CAD File Name / Path                                                                              |
| `pattern_file`      | JSON          | Pattern File (PDF / DXF) {name,size,type,url}                                                     |
| `buyer_id`          | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                               |
| `style_no`          | VARCHAR(255)  | Style No. _inherits from order_                                                                   |
| `item_description`  | VARCHAR(255)  | Item Description / Fabrication _inherits from order_                                              |
| `season`            | VARCHAR(80)   | Season _inherits from order_; one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional |
| `fit`               | VARCHAR(255)  | Fit _inherits from order_                                                                         |
| `size_range`        | VARCHAR(255)  | Size Range _inherits from order_                                                                  |
| `gauge`             | VARCHAR(80)   | Gauge _inherits from order_; one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                         |
| `base_size`         | VARCHAR(255)  | Base Size                                                                                         |
| `shrink_length`     | DECIMAL(6,2)  | Shrinkage – Length %                                                                              |
| `shrink_width`      | DECIMAL(6,2)  | Shrinkage – Width %                                                                               |
| `marker_width`      | DECIMAL(18,3) | Marker Width (in)                                                                                 |
| `marker_length`     | DECIMAL(18,3) | Marker Length (in)                                                                                |
| `marker_efficiency` | DECIMAL(6,2)  | Marker Efficiency %                                                                               |
| `grading_note`      | TEXT          | Grading Rule Note                                                                                 |
| `approved_by`       | VARCHAR(255)  | Approved By                                                                                       |
| `approved_on`       | DATE          | Approved On                                                                                       |
| `notes`             | TEXT          | Notes                                                                                             |

### Child table `block_patterns_pieces` Pattern Pieces

| Column              | Type          | Notes                                          |
| ------------------- | ------------- | ---------------------------------------------- |
| `block_patterns_id` | VARCHAR(40)   | FK → block_patterns.id (ON DELETE CASCADE)     |
| `line_no`           | INT           | row order                                      |
| `piece`             | VARCHAR(255)  | Piece Name                                     |
| `cut_qty`           | DECIMAL(18,3) | Cut Qty                                        |
| `fabric`            | VARCHAR(255)  | Fabric / Yarn                                  |
| `grain`             | VARCHAR(80)   | Grain one of: Lengthwise, Crosswise, Bias, Any |
| `length`            | DECIMAL(18,3) | Length (in)                                    |
| `width`             | DECIMAL(18,3) | Width (in)                                     |
| `notes`             | VARCHAR(255)  | Notes                                          |

## BOM Sheets (Bill of Materials) `boms`

_Module: BD Office · REST: `/bom-sheets` · number: `bomNo` = BOM-00001…_

| Column             | Type          | Rules / notes                                                                                     |
| ------------------ | ------------- | ------------------------------------------------------------------------------------------------- |
| `bom_no`           | VARCHAR(255)  | BOM No.                                                                                           |
| `order_id`         | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                    |
| `version`          | VARCHAR(255)  | Version default "V1"                                                                              |
| `date`             | DATE          | Date                                                                                              |
| `status`           | VARCHAR(80)   | Status one of: Draft, Issued, Revised, Approved, Cancelled; default "Draft"                       |
| `basis`            | VARCHAR(80)   | Consumption Basis one of: Per Dozen, Per Piece; default "Per Dozen"                               |
| `buyer_id`         | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                               |
| `style_no`         | VARCHAR(255)  | Style No. _inherits from order_                                                                   |
| `season`           | VARCHAR(80)   | Season _inherits from order_; one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional |
| `item_description` | VARCHAR(255)  | Item Description / Fabrication _inherits from order_                                              |
| `content`          | VARCHAR(255)  | Content / Composition _inherits from order_                                                       |
| `gauge`            | VARCHAR(80)   | Gauge _inherits from order_; one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                         |
| `yarn_count`       | VARCHAR(255)  | Yarn Count / Ends _inherits from order_                                                           |
| `color_way`        | VARCHAR(255)  | Colour(s) _inherits from order_                                                                   |
| `total_qty`        | DECIMAL(18,3) | Order Qty _inherits from order_                                                                   |
| `factory_id`       | VARCHAR(40)   | Factory _inherits from order_; FK → factories                                                     |
| `shipment_date`    | DATE          | Buyer Shipment Date _inherits from order_                                                         |
| `total_amount`     | DECIMAL(18,2) | Total Material Cost _computed_                                                                    |
| `notes`            | TEXT          | Notes                                                                                             |

### Child table `boms_lines` Material Lines

| Column        | Type          | Notes                                                                                        |
| ------------- | ------------- | -------------------------------------------------------------------------------------------- |
| `boms_id`     | VARCHAR(40)   | FK → boms.id (ON DELETE CASCADE)                                                             |
| `line_no`     | INT           | row order                                                                                    |
| `category`    | VARCHAR(80)   | Category one of: Yarn, Trim, Label, Button / Hardware, Thread, Packing, Poly / Carton, Other |
| `item`        | VARCHAR(255)  | Item                                                                                         |
| `description` | VARCHAR(255)  | Description / Spec                                                                           |
| `supplier_id` | VARCHAR(40)   | Supplier FK → suppliers                                                                      |
| `color`       | VARCHAR(255)  | Colour                                                                                       |
| `unit`        | VARCHAR(255)  | Unit                                                                                         |
| `cons_per_dz` | DECIMAL(18,3) | Cons / Dz                                                                                    |
| `wastage_pct` | DECIMAL(6,2)  | Wastage %                                                                                    |
| `total_cons`  | DECIMAL(18,3) | Total Cons / Dz _computed_                                                                   |
| `req_qty`     | DECIMAL(18,3) | Required Qty _computed_                                                                      |
| `unit_price`  | DECIMAL(18,2) | Unit Price                                                                                   |
| `amount`      | DECIMAL(18,2) | Amount _computed_                                                                            |

## Material / Fabric Bookings `bookings`

_Module: BD Office · REST: `/material-bookings` · number: `bookingNo` = BKG-00001…_

| Column             | Type         | Rules / notes                                                                     |
| ------------------ | ------------ | --------------------------------------------------------------------------------- |
| `booking_no`       | VARCHAR(255) | Booking No.                                                                       |
| `order_id`         | VARCHAR(40)  | Order / PO required; **FK → orders** (order link); FK → orders                    |
| `booking_date`     | DATE         | Booking Date                                                                      |
| `prepared_by`      | VARCHAR(255) | Prepared By                                                                       |
| `status`           | VARCHAR(80)  | Status one of: Draft, Submitted, Negotiating, Approved, Rejected; default "Draft" |
| `composition`      | VARCHAR(255) | Composition                                                                       |
| `process_loss`     | DECIMAL(6,2) | Process Loss %                                                                    |
| `others_fabric`    | VARCHAR(255) | Others Fabric                                                                     |
| `rib`              | VARCHAR(255) | Rib                                                                               |
| `collar`           | VARCHAR(255) | Collar                                                                            |
| `item_image`       | MEDIUMTEXT   | Order Item Image _inherits from order_                                            |
| `buyer_id`         | VARCHAR(40)  | Buyer / Customer _inherits from order_; FK → buyers                               |
| `style_no`         | VARCHAR(255) | Style No. _inherits from order_                                                   |
| `pantone`          | VARCHAR(255) | Pantone _inherits from order_                                                     |
| `yarn_count`       | VARCHAR(255) | Yarn Count / Ends _inherits from order_                                           |
| `item_description` | VARCHAR(255) | Item Description / Fabrication _inherits from order_                              |

### Child table `bookings_lines` Booking Lines

| Column             | Type          | Notes                                |
| ------------------ | ------------- | ------------------------------------ |
| `bookings_id`      | VARCHAR(40)   | FK → bookings.id (ON DELETE CASCADE) |
| `line_no`          | INT           | row order                            |
| `style`            | VARCHAR(255)  | Style                                |
| `color`            | VARCHAR(255)  | Colour                               |
| `item`             | VARCHAR(255)  | Item                                 |
| `ship_date`        | DATE          | Shipment Date                        |
| `qty`              | DECIMAL(18,3) | Garments Qty                         |
| `unit_price`       | DECIMAL(18,2) | Unit Price                           |
| `total`            | DECIMAL(18,2) | Total Value _computed_               |
| `description`      | VARCHAR(255)  | Description of Garments              |
| `pantone`          | VARCHAR(255)  | Pantone                              |
| `body_fabrication` | VARCHAR(255)  | Body Fabrication                     |
| `yarn_count`       | VARCHAR(255)  | Yarn Count For Body                  |

## Back-to-Back LCs `btb_lcs`

_Module: BD Office · REST: `/back-to-back-lc` · number: `lcNo` = BTB-0001…_

| Column           | Type          | Rules / notes                                                             |
| ---------------- | ------------- | ------------------------------------------------------------------------- |
| `lc_no`          | VARCHAR(255)  | BTB LC No.                                                                |
| `master_lc_no`   | VARCHAR(255)  | Master LC / Contract No.                                                  |
| `order_id`       | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders            |
| `contract_id`    | VARCHAR(40)   | Sales Contract FK → sales_contracts                                       |
| `bank_id`        | VARCHAR(40)   | Opening Bank FK → bank_accounts                                           |
| `supplier_id`    | VARCHAR(40)   | Beneficiary (Supplier) FK → suppliers                                     |
| `item`           | VARCHAR(255)  | Item (Yarn / Trims …)                                                     |
| `currency`       | VARCHAR(80)   | Currency one of: USD, BDT, EUR, GBP; default "USD"                        |
| `amount`         | DECIMAL(18,2) | LC Amount                                                                 |
| `open_date`      | DATE          | Open Date                                                                 |
| `expiry_date`    | DATE          | Expiry Date                                                               |
| `last_ship_date` | DATE          | Last Shipment Date                                                        |
| `tenor_days`     | DECIMAL(18,3) | Tenor (days)                                                              |
| `status`         | VARCHAR(80)   | Status one of: Applied, Opened, Accepted, Paid, Closed; default "Applied" |
| `remarks`        | TEXT          | Remarks                                                                   |

## Order Budgets `budgets`

_Module: BD Office · REST: `/budgets` · number: `budgetNo` = BDG-00001…_

| Column                   | Type          | Rules / notes                                                                     |
| ------------------------ | ------------- | --------------------------------------------------------------------------------- |
| `budget_no`              | VARCHAR(255)  | Budget No.                                                                        |
| `order_id`               | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                    |
| `pre_costing_date`       | DATE          | Pre-Costing Date                                                                  |
| `post_costing_date`      | DATE          | Post-Costing Date                                                                 |
| `status`                 | VARCHAR(80)   | Status one of: Draft, Submitted, Negotiating, Approved, Rejected; default "Draft" |
| `buyer_id`               | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                               |
| `style_no`               | VARCHAR(255)  | Style No. _inherits from order_                                                   |
| `color_way`              | VARCHAR(255)  | Colour(s) _inherits from order_                                                   |
| `payment_mode`           | VARCHAR(80)   | Payment Mode _inherits from order_; one of: LC, TT, Cash, DP, DA, Open Account    |
| `shipment_date`          | DATE          | Buyer Shipment Date _inherits from order_                                         |
| `total_qty`              | DECIMAL(18,3) | Quantity _inherits from order_                                                    |
| `item_image`             | MEDIUMTEXT    | Item Image / Picture _inherits from order_                                        |
| `finance_cost`           | DECIMAL(18,2) | Finance / Commercial & Logistic Cost                                              |
| `deferred_interest`      | DECIMAL(18,2) | Deferred Payment With Interest                                                    |
| `other_cost`             | DECIMAL(18,2) | Other Cost                                                                        |
| `factory_c_m`            | DECIMAL(18,2) | Factory CM Total                                                                  |
| `total_fabric_cost`      | DECIMAL(18,2) | Total Fabric Cost _computed_                                                      |
| `total_accessories_cost` | DECIMAL(18,2) | Total Accessories Cost _computed_                                                 |
| `grand_total`            | DECIMAL(18,2) | Grand Total _computed_                                                            |
| `total_expense`          | DECIMAL(18,2) | Total Expense _computed_                                                          |
| `net_earning`            | DECIMAL(18,2) | Net Earning _computed_                                                            |
| `lc_value`               | DECIMAL(18,2) | LC / Order Value                                                                  |

### Child table `budgets_fabric` Fabric / Yarn Cost

| Column         | Type          | Notes                                                 |
| -------------- | ------------- | ----------------------------------------------------- |
| `budgets_id`   | VARCHAR(40)   | FK → budgets.id (ON DELETE CASCADE)                   |
| `line_no`      | INT           | row order                                             |
| `group`        | VARCHAR(80)   | Group one of: Yarn, Knitting, Dyeing + Finishing, AOP |
| `description`  | VARCHAR(255)  | Description                                           |
| `supplier_id`  | VARCHAR(40)   | Supplier FK → suppliers                               |
| `yarn_count`   | VARCHAR(255)  | Yarn Count                                            |
| `unit_price`   | DECIMAL(18,2) | Unit Price ($)                                        |
| `consumption`  | DECIMAL(18,3) | Consumption (Kg/Dz)                                   |
| `wastage_pct`  | DECIMAL(6,2)  | W %                                                   |
| `total_kg`     | DECIMAL(18,3) | Total Qty (Kg) _computed_                             |
| `total_cost`   | DECIMAL(18,2) | Total Cost _computed_                                 |
| `pre_cost_pct` | DECIMAL(18,3) | Pre-Cost % _computed_                                 |

### Child table `budgets_accessories` Accessories Cost

| Column         | Type          | Notes                               |
| -------------- | ------------- | ----------------------------------- |
| `budgets_id`   | VARCHAR(40)   | FK → budgets.id (ON DELETE CASCADE) |
| `line_no`      | INT           | row order                           |
| `description`  | VARCHAR(255)  | Accessories / Description           |
| `supplier_id`  | VARCHAR(40)   | Supplier FK → suppliers             |
| `unit_price`   | DECIMAL(18,2) | Unit Price ($)                      |
| `unit`         | VARCHAR(255)  | Unit (in number)                    |
| `cons_per_pc`  | DECIMAL(18,3) | Consumption / Pc                    |
| `wastage_pct`  | DECIMAL(6,2)  | W %                                 |
| `total_qty`    | DECIMAL(18,3) | Total Qty _computed_                |
| `total_cost`   | DECIMAL(18,2) | Total Cost _computed_               |
| `pre_cost_pct` | DECIMAL(18,3) | Pre-Cost % _computed_               |

## Commission Invoices `commission_invoices`

_Module: BD Office · REST: `/commission-invoices` · number: `invNo` = COM-00001…_

| Column           | Type          | Rules / notes                                                  |
| ---------------- | ------------- | -------------------------------------------------------------- |
| `inv_no`         | VARCHAR(255)  | Invoice No.                                                    |
| `date`           | DATE          | Date                                                           |
| `order_id`       | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders |
| `shipment_id`    | VARCHAR(40)   | Shipment FK → shipments                                        |
| `buyer_id`       | VARCHAR(40)   | Buyer _inherits from order_; FK → buyers                       |
| `fob_value`      | DECIMAL(18,2) | FOB Value                                                      |
| `commission_pct` | DECIMAL(6,2)  | Commission % default 5                                         |
| `amount`         | DECIMAL(18,2) | Commission Amount _computed_                                   |
| `status`         | VARCHAR(80)   | Status one of: Unpaid, Partial, Paid; default "Unpaid"         |
| `remarks`        | TEXT          | Remarks                                                        |

## Trim & Compliance Approvals `compliance`

_Module: BD Office · REST: `/approvals` · number: `approvalNo` = APR-00001…_

| Column             | Type         | Rules / notes                                                                                                                                                                   |
| ------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `approval_no`      | VARCHAR(255) | Approval No.                                                                                                                                                                    |
| `order_id`         | VARCHAR(40)  | Order / PO required; **FK → orders** (order link); FK → orders                                                                                                                  |
| `type`             | VARCHAR(80)  | Approval Type required; one of: Main Label, Care Label, Shipping Mark, Poly Bag, DC Sticker, Placement Approval, Trim Card, Price Ticket, Hang Tag, Carton Marking, Test Report |
| `status`           | VARCHAR(80)  | Status one of: Pending, Sent, Approved, AWC, Not Approved, Resubmit; default "Pending"                                                                                          |
| `sent_date`        | DATE         | Sending Date                                                                                                                                                                    |
| `rcv_date`         | DATE         | Buyer Reply Date                                                                                                                                                                |
| `approved_on`      | DATE         | Approved On                                                                                                                                                                     |
| `comment`          | TEXT         | Comment                                                                                                                                                                         |
| `file`             | JSON         | Approval File / Photo {name,size,type,url}                                                                                                                                      |
| `buyer_id`         | VARCHAR(40)  | Buyer / Customer _inherits from order_; FK → buyers                                                                                                                             |
| `style_no`         | VARCHAR(255) | Style No. _inherits from order_                                                                                                                                                 |
| `item_description` | VARCHAR(255) | Item Description / Fabrication _inherits from order_                                                                                                                            |

## Costing Sheets `costings`

_Module: BD Office · REST: `/costing-sheets` · number: `costNo` = CST-00001…_

| Column               | Type          | Rules / notes                                                                                                                                   |
| -------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `cost_no`            | VARCHAR(255)  | Costing No.                                                                                                                                     |
| `order_id`           | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                                                                  |
| `inquiry_id`         | VARCHAR(40)   | Inquiry (optional) FK → inquiries                                                                                                               |
| `version`            | VARCHAR(255)  | Version default "V1"                                                                                                                            |
| `date`               | DATE          | Date                                                                                                                                            |
| `status`             | VARCHAR(80)   | Status one of: Draft, Submitted, Negotiating, Approved, Rejected; default "Draft"                                                               |
| `buyer_id`           | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                                                                             |
| `style_no`           | VARCHAR(255)  | Style No. _inherits from order_                                                                                                                 |
| `item_description`   | VARCHAR(255)  | Item Description / Fabrication _inherits from order_                                                                                            |
| `content`            | VARCHAR(255)  | Content / Composition _inherits from order_                                                                                                     |
| `gauge`              | VARCHAR(80)   | Gauge _inherits from order_; one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                                                                       |
| `yarn_count`         | VARCHAR(255)  | Yarn Count / Ends _inherits from order_                                                                                                         |
| `og_weight`          | VARCHAR(255)  | OG Weight _inherits from order_                                                                                                                 |
| `currency`           | VARCHAR(80)   | Currency _inherits from order_; one of: USD, BDT, EUR, GBP; default "USD"                                                                       |
| `total_qty`          | DECIMAL(18,3) | Costing Qty _inherits from order_                                                                                                               |
| `payment_terms`      | VARCHAR(80)   | Payment Terms _inherits from order_; one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60 |
| `subtotal_per_pc`    | DECIMAL(18,2) | Cost Subtotal / Pc _computed_                                                                                                                   |
| `commercial_pct`     | DECIMAL(6,2)  | Commercial / Finance % default 2                                                                                                                |
| `commission_pct`     | DECIMAL(6,2)  | Buying Commission % default 5                                                                                                                   |
| `margin_pct`         | DECIMAL(6,2)  | Factory Margin % default 0                                                                                                                      |
| `fob_per_pc`         | DECIMAL(18,2) | FOB / Pc _computed_                                                                                                                             |
| `fob_per_dz`         | DECIMAL(18,2) | FOB / Dozen _computed_                                                                                                                          |
| `commission_per_pc`  | DECIMAL(18,2) | Commission / Pc _computed_                                                                                                                      |
| `buyer_target_price` | DECIMAL(18,2) | Buyer Target Price                                                                                                                              |
| `notes`              | TEXT          | Notes                                                                                                                                           |

### Child table `costings_items` Cost Items

| Column        | Type          | Notes                                                                                                                                                                                     |
| ------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `costings_id` | VARCHAR(40)   | FK → costings.id (ON DELETE CASCADE)                                                                                                                                                      |
| `line_no`     | INT           | row order                                                                                                                                                                                 |
| `category`    | VARCHAR(80)   | Category one of: Yarn, Knitting, Linking, Dyeing / Washing, Finishing, Print / Embroidery, Trims & Accessories, Packing, Testing, Freight / Logistics, Commercial, CM (Cut & Make), Other |
| `description` | VARCHAR(255)  | Description                                                                                                                                                                               |
| `composition` | VARCHAR(255)  | Composition / Count                                                                                                                                                                       |
| `qty`         | DECIMAL(18,3) | Qty                                                                                                                                                                                       |
| `unit`        | VARCHAR(255)  | Unit                                                                                                                                                                                      |
| `price`       | DECIMAL(18,2) | Price                                                                                                                                                                                     |
| `basis`       | VARCHAR(255)  | Basis                                                                                                                                                                                     |
| `per_pc`      | DECIMAL(18,2) | Cost / Pc _computed_                                                                                                                                                                      |
| `remarks`     | VARCHAR(255)  | Remarks                                                                                                                                                                                   |

## Debit & Credit Notes `debit_credit_notes`

_Module: BD Office · REST: `/debit-credit-notes` · number: `noteNo` = DCN-00001…_

| Column        | Type          | Rules / notes                                          |
| ------------- | ------------- | ------------------------------------------------------ |
| `note_no`     | VARCHAR(255)  | Note No.                                               |
| `date`        | DATE          | Date                                                   |
| `type`        | VARCHAR(80)   | Type required; one of: Debit Note, Credit Note         |
| `order_id`    | VARCHAR(40)   | Order / PO **FK → orders** (order link); FK → orders   |
| `buyer_id`    | VARCHAR(40)   | Buyer FK → buyers                                      |
| `supplier_id` | VARCHAR(40)   | Supplier / Factory party FK → suppliers                |
| `reason`      | VARCHAR(255)  | Reason                                                 |
| `amount`      | DECIMAL(18,2) | Amount required                                        |
| `status`      | VARCHAR(80)   | Status one of: Unpaid, Partial, Paid; default "Unpaid" |
| `remarks`     | TEXT          | Remarks                                                |

## Document Store (Order Files) `documents`

_Module: BD Office · REST: `/document-store` · number: `docNo` = DOC-00001…_

| Column     | Type         | Rules / notes                                                                                                                     |
| ---------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `doc_no`   | VARCHAR(255) | Doc No.                                                                                                                           |
| `order_id` | VARCHAR(40)  | Order / PO **FK → orders** (order link); FK → orders                                                                              |
| `category` | VARCHAR(80)  | Category required; one of: Buyer PO, Tech Pack, Artwork, Test Report, Certificate, Invoice, Packing List, Email / Approval, Other |
| `title`    | VARCHAR(255) | Title required                                                                                                                    |
| `date`     | DATE         | Date                                                                                                                              |
| `file`     | JSON         | File required; {name,size,type,url}                                                                                               |
| `notes`    | TEXT         | Notes                                                                                                                             |

## Factory Quotations (RFQ) `factory_quotations`

_Module: BD Office · REST: `/factory-quotations` · number: `rfqNo` = RFQ-00001…_

| Column              | Type          | Rules / notes                                                                                                                                   |
| ------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `rfq_no`            | VARCHAR(255)  | RFQ No.                                                                                                                                         |
| `order_id`          | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                                                                  |
| `factory_id`        | VARCHAR(40)   | Factory required; FK → factories                                                                                                                |
| `request_date`      | DATE          | Request Date                                                                                                                                    |
| `received_date`     | DATE          | Quotation Received                                                                                                                              |
| `valid_until`       | DATE          | Valid Until                                                                                                                                     |
| `status`            | VARCHAR(80)   | Status one of: Requested, Received, Shortlisted, Selected, Rejected; default "Requested"                                                        |
| `buyer_id`          | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                                                                             |
| `style_no`          | VARCHAR(255)  | Style No. _inherits from order_                                                                                                                 |
| `item_description`  | VARCHAR(255)  | Item Description / Fabrication _inherits from order_                                                                                            |
| `content`           | VARCHAR(255)  | Content / Composition _inherits from order_                                                                                                     |
| `gauge`             | VARCHAR(80)   | Gauge _inherits from order_; one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                                                                       |
| `total_qty`         | DECIMAL(18,3) | Qty _inherits from order_                                                                                                                       |
| `shipment_date`     | DATE          | Buyer Shipment Date _inherits from order_                                                                                                       |
| `payment_terms`     | VARCHAR(80)   | Payment Terms _inherits from order_; one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60 |
| `yarn_cost`         | DECIMAL(18,2) | Yarn Cost / Pc                                                                                                                                  |
| `cm_cost`           | DECIMAL(18,2) | CM / Knitting+Making / Pc                                                                                                                       |
| `other_cost`        | DECIMAL(18,2) | Other Cost / Pc                                                                                                                                 |
| `quoted_price`      | DECIMAL(18,2) | Quoted Price / Pc required                                                                                                                      |
| `lead_time_days`    | DECIMAL(18,3) | Lead Time (days)                                                                                                                                |
| `moq`               | DECIMAL(18,3) | MOQ                                                                                                                                             |
| `offered_ship_date` | DATE          | Offered Ship Date                                                                                                                               |
| `remarks`           | TEXT          | Remarks                                                                                                                                         |

## QC / Inspection Reports `inspections`

_Module: BD Office · REST: `/inspections` · number: `inspNo` = INS-00001…_

| Column          | Type          | Rules / notes                                                                       |
| --------------- | ------------- | ----------------------------------------------------------------------------------- |
| `insp_no`       | VARCHAR(255)  | Inspection No.                                                                      |
| `order_id`      | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                      |
| `type`          | VARCHAR(80)   | Inspection Type required; one of: Inline, Mid-line, Pre-final, Final, Re-inspection |
| `date`          | DATE          | Date                                                                                |
| `inspector`     | VARCHAR(255)  | Inspector                                                                           |
| `aql_level`     | VARCHAR(80)   | AQL Level one of: AQL 1.5, AQL 2.5, AQL 4.0; default "AQL 2.5"                      |
| `lot_size`      | DECIMAL(18,3) | Lot Size                                                                            |
| `sample_size`   | DECIMAL(18,3) | Sample Size                                                                         |
| `major_allowed` | DECIMAL(18,3) | Major Allowed                                                                       |
| `minor_allowed` | DECIMAL(18,3) | Minor Allowed                                                                       |
| `total_defects` | DECIMAL(18,3) | Total Defects _computed_                                                            |
| `result`        | VARCHAR(80)   | Result one of: Pass, Fail, Hold, Pending; default "Pending"                         |
| `buyer_id`      | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                 |
| `style_no`      | VARCHAR(255)  | Style No. _inherits from order_                                                     |
| `factory_id`    | VARCHAR(40)   | Factory _inherits from order_; FK → factories                                       |
| `total_qty`     | DECIMAL(18,3) | Order Qty _inherits from order_                                                     |
| `remarks`       | TEXT          | Remarks / Corrective Action                                                         |

### Child table `inspections_defects` Defects Found

| Column           | Type          | Notes                                   |
| ---------------- | ------------- | --------------------------------------- |
| `inspections_id` | VARCHAR(40)   | FK → inspections.id (ON DELETE CASCADE) |
| `line_no`        | INT           | row order                               |
| `defect`         | VARCHAR(255)  | Defect                                  |
| `critical`       | DECIMAL(18,3) | Critical                                |
| `major`          | DECIMAL(18,3) | Major                                   |
| `minor`          | DECIMAL(18,3) | Minor                                   |
| `notes`          | VARCHAR(255)  | Notes                                   |

## Lab Test Reports `lab_tests`

_Module: BD Office · REST: `/test-reports` · number: `reportNo` = TST-0001…_

| Column      | Type         | Rules / notes                                                                                                                             |
| ----------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `report_no` | VARCHAR(255) | Report No.                                                                                                                                |
| `order_id`  | VARCHAR(40)  | Order / PO required; **FK → orders** (order link); FK → orders                                                                            |
| `test`      | VARCHAR(80)  | Test required; one of: Fibre Content, Wash Test, Pilling, Colour Fastness, Shrinkage, Formaldehyde, Needle Detection, Flammability, Other |
| `lab`       | VARCHAR(255) | Laboratory                                                                                                                                |
| `date`      | DATE         | Report Date                                                                                                                               |
| `result`    | VARCHAR(80)  | Result one of: Pass, Fail, Hold, Pending; default "Pending"                                                                               |
| `file`      | JSON         | Report File {name,size,type,url}                                                                                                          |
| `remarks`   | TEXT         | Remarks                                                                                                                                   |
| `buyer_id`  | VARCHAR(40)  | Buyer / Customer _inherits from order_; FK → buyers                                                                                       |
| `style_no`  | VARCHAR(255) | Style No. _inherits from order_                                                                                                           |
| `content`   | VARCHAR(255) | Content / Composition _inherits from order_                                                                                               |

## Measurement & Grading Sheets `measurements`

_Module: BD Office · REST: `/measurement-sheets` · number: `msNo` = MS-00001…_

| Column             | Type         | Rules / notes                                                               |
| ------------------ | ------------ | --------------------------------------------------------------------------- |
| `ms_no`            | VARCHAR(255) | Sheet No.                                                                   |
| `order_id`         | VARCHAR(40)  | Order / PO required; **FK → orders** (order link); FK → orders              |
| `version`          | VARCHAR(255) | Version default "V1"                                                        |
| `date`             | DATE         | Date                                                                        |
| `status`           | VARCHAR(80)  | Status one of: Draft, Issued, Revised, Approved, Cancelled; default "Draft" |
| `ref_no`           | VARCHAR(255) | Ref                                                                         |
| `td`               | VARCHAR(255) | TD                                                                          |
| `buyer_id`         | VARCHAR(40)  | Buyer / Customer _inherits from order_; FK → buyers                         |
| `style_no`         | VARCHAR(255) | Style No. _inherits from order_                                             |
| `item_description` | VARCHAR(255) | Item Description / Fabrication _inherits from order_                        |
| `content`          | VARCHAR(255) | Content / Composition _inherits from order_                                 |
| `gauge`            | VARCHAR(80)  | Gauge _inherits from order_; one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG   |
| `yarn_count`       | VARCHAR(255) | Yarn Count / Ends _inherits from order_                                     |
| `stitch`           | VARCHAR(255) | Stitch _inherits from order_                                                |
| `og_weight`        | VARCHAR(255) | OG Weight _inherits from order_                                             |
| `color_way`        | VARCHAR(255) | Colour(s) _inherits from order_                                             |
| `fit`              | VARCHAR(255) | Fit _inherits from order_                                                   |
| `size_m2`          | VARCHAR(255) | Size −2                                                                     |
| `size_m1`          | VARCHAR(255) | Size −1 default "1X"                                                        |
| `size_base`        | VARCHAR(255) | Base Size default "2X"                                                      |
| `size_p1`          | VARCHAR(255) | Size +1 default "3X"                                                        |
| `size_p2`          | VARCHAR(255) | Size +2                                                                     |
| `notes`            | TEXT         | Notes                                                                       |

### Child table `measurements_poms` Points of Measure (Fit Spec + Grade Rule)

| Column            | Type          | Notes                                          |
| ----------------- | ------------- | ---------------------------------------------- |
| `measurements_id` | VARCHAR(40)   | FK → measurements.id (ON DELETE CASCADE)       |
| `line_no`         | INT           | row order                                      |
| `section`         | VARCHAR(80)   | Section one of: TOP, PANT, SKIRT, DRESS, OTHER |
| `no`              | DECIMAL(18,3) | No.                                            |
| `pom`             | VARCHAR(255)  | POM Description                                |
| `tol`             | DECIMAL(18,3) | Tol (±)                                        |
| `initial_spec`    | VARCHAR(255)  | Initial Spec                                   |
| `revised_spec`    | VARCHAR(255)  | Revised Spec                                   |
| `grade_down`      | DECIMAL(18,3) | Grade ↓ (per size)                             |
| `grade_up`        | DECIMAL(18,3) | Grade ↑ (per size)                             |
| `v_m2`            | DECIMAL(18,3) | Size −2 _computed_                             |
| `v_m1`            | DECIMAL(18,3) | Size −1 _computed_                             |
| `v_base`          | DECIMAL(18,3) | Base _computed_                                |
| `v_p1`            | DECIMAL(18,3) | Size +1 _computed_                             |
| `v_p2`            | DECIMAL(18,3) | Size +2 _computed_                             |

## Pre-Production Meetings `pp_meetings`

_Module: BD Office · REST: `/pp-meetings` · number: `ppmNo` = PPM-0001…_

| Column          | Type          | Rules / notes                                                  |
| --------------- | ------------- | -------------------------------------------------------------- |
| `ppm_no`        | VARCHAR(255)  | Meeting No.                                                    |
| `order_id`      | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders |
| `date`          | DATE          | Meeting Date                                                   |
| `venue`         | VARCHAR(255)  | Venue                                                          |
| `attendees`     | VARCHAR(255)  | Attendees                                                      |
| `bulk_approved` | BOOLEAN       | Bulk production approved                                       |
| `buyer_id`      | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers            |
| `style_no`      | VARCHAR(255)  | Style No. _inherits from order_                                |
| `factory_id`    | VARCHAR(40)   | Factory _inherits from order_; FK → factories                  |
| `total_qty`     | DECIMAL(18,3) | Order Qty _inherits from order_                                |
| `shipment_date` | DATE          | Buyer Shipment Date _inherits from order_                      |
| `notes`         | TEXT          | General Notes                                                  |

### Child table `pp_meetings_points` Discussion Points

| Column           | Type         | Notes                                   |
| ---------------- | ------------ | --------------------------------------- |
| `pp_meetings_id` | VARCHAR(40)  | FK → pp_meetings.id (ON DELETE CASCADE) |
| `line_no`        | INT          | row order                               |
| `topic`          | VARCHAR(255) | Topic                                   |
| `decision`       | VARCHAR(255) | Decision / Agreement                    |
| `responsible`    | VARCHAR(255) | Responsible                             |
| `due_date`       | DATE         | Due Date                                |
| `status`         | VARCHAR(255) | Status                                  |

## Material Purchase Orders (Sourcing) `purchase_orders`

_Module: BD Office · REST: `/material-purchase-orders` · number: `poNo` = MPO-00001…_

| Column          | Type          | Rules / notes                                                                                                                           |
| --------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `po_no`         | VARCHAR(255)  | PO No.                                                                                                                                  |
| `order_id`      | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                                                          |
| `supplier_id`   | VARCHAR(40)   | Supplier required; FK → suppliers                                                                                                       |
| `category`      | VARCHAR(80)   | Category one of: Yarn, Trims & Accessories, Labels, Packing, Washing / Dyeing, Printing / Embroidery, Testing Lab, Freight / CNF, Other |
| `order_date`    | DATE          | Order Date                                                                                                                              |
| `delivery_date` | DATE          | Delivery Date                                                                                                                           |
| `payment_terms` | VARCHAR(80)   | Payment Terms one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60                |
| `status`        | VARCHAR(80)   | Status one of: Ordered, Partially Received, Received, Cancelled; default "Ordered"                                                      |
| `total_amount`  | DECIMAL(18,2) | Total Amount _computed_                                                                                                                 |
| `remarks`       | TEXT          | Remarks                                                                                                                                 |

### Child table `purchase_orders_lines` Items

| Column               | Type          | Notes                                       |
| -------------------- | ------------- | ------------------------------------------- |
| `purchase_orders_id` | VARCHAR(40)   | FK → purchase_orders.id (ON DELETE CASCADE) |
| `line_no`            | INT           | row order                                   |
| `item`               | VARCHAR(255)  | Item                                        |
| `description`        | VARCHAR(255)  | Description / Spec                          |
| `color`              | VARCHAR(255)  | Colour                                      |
| `unit`               | VARCHAR(255)  | Unit                                        |
| `qty`                | DECIMAL(18,3) | Qty                                         |
| `unit_price`         | DECIMAL(18,2) | Unit Price                                  |
| `amount`             | DECIMAL(18,2) | Amount _computed_                           |

## Sales Contracts (to Factory) `sales_contracts`

_Module: BD Office · REST: `/sales-contracts` · number: `contractNo` = SC-00001…_

| Column             | Type          | Rules / notes                                                                                                                                      |
| ------------------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contract_no`      | VARCHAR(255)  | Contract No.                                                                                                                                       |
| `order_id`         | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                                                                     |
| `factory_id`       | VARCHAR(40)   | Factory required; _inherits from order_; FK → factories                                                                                            |
| `contract_date`    | DATE          | Contract Date                                                                                                                                      |
| `signed_date`      | DATE          | Signed Date                                                                                                                                        |
| `status`           | VARCHAR(80)   | Status one of: Draft, Issued, Signed, Cancelled; default "Draft"                                                                                   |
| `buyer_id`         | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                                                                                |
| `style_no`         | VARCHAR(255)  | Style No. _inherits from order_                                                                                                                    |
| `item_description` | VARCHAR(255)  | Item Description / Fabrication _inherits from order_                                                                                               |
| `shipment_date`    | DATE          | Buyer Shipment Date _inherits from order_                                                                                                          |
| `currency`         | VARCHAR(80)   | Currency _inherits from order_; one of: USD, BDT, EUR, GBP; default "USD"                                                                          |
| `payment_terms`    | VARCHAR(80)   | Payment Terms _inherits from order_; one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60    |
| `port_loading`     | VARCHAR(255)  | Port of Loading _inherits from order_; default "Chattogram, Bangladesh"                                                                            |
| `port_discharge`   | VARCHAR(255)  | Port of Discharge _inherits from order_                                                                                                            |
| `contract_value`   | DECIMAL(18,2) | Contract Value _computed_                                                                                                                          |
| `lc_type`          | VARCHAR(255)  | LC / Payment Type                                                                                                                                  |
| `penalty_clause`   | TEXT          | Delay / Penalty Clause                                                                                                                             |
| `terms`            | TEXT          | Terms & Conditions default "Quality as per approved TOP sample. Packing as per buyer guideline. Shipment on or before the agreed ex-factory date." |
| `notes`            | TEXT          | Notes                                                                                                                                              |

### Child table `sales_contracts_items` Contract Items

| Column               | Type          | Notes                                       |
| -------------------- | ------------- | ------------------------------------------- |
| `sales_contracts_id` | VARCHAR(40)   | FK → sales_contracts.id (ON DELETE CASCADE) |
| `line_no`            | INT           | row order                                   |
| `style`              | VARCHAR(255)  | Style                                       |
| `color`              | VARCHAR(255)  | Colour                                      |
| `qty`                | DECIMAL(18,3) | Qty                                         |
| `unit_price`         | DECIMAL(18,2) | Factory Price                               |
| `total`              | DECIMAL(18,2) | Amount _computed_                           |

## Sample Tracker (Fit · L/D · PP · TOP …) `samples`

_Module: BD Office · REST: `/samples` · number: `sampleNo` = SMP-00001…_

| Column             | Type          | Rules / notes                                                                                                                                                                                                                                                                                                 |
| ------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sample_no`        | VARCHAR(255)  | Sample No.                                                                                                                                                                                                                                                                                                    |
| `order_id`         | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                                                                                                                                                                                                                                |
| `stage`            | VARCHAR(80)   | Sample Stage required; one of: Proto Sample, Accessories / Main Label, 1st Fit Sample, 2nd Fit Sample, 3rd Fit Sample, 4th Fit Sample, 1st Lab Dip, 2nd Lab Dip, 1st Knit Down, 2nd Knit Down, PP Sample, 2nd PP Sample, 3rd PP Sample, TOP Sample, Salesman / Showroom Sample, Photo Sample, Shipment Sample |
| `status`           | VARCHAR(80)   | Status one of: Planned, Sent, Approved, AWC, Not Approved, Resubmit, Cancelled; default "Planned"                                                                                                                                                                                                             |
| `qty`              | DECIMAL(18,3) | Sample Qty default 1                                                                                                                                                                                                                                                                                          |
| `buyer_id`         | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                                                                                                                                                                                                                                           |
| `style_no`         | VARCHAR(255)  | Style No. _inherits from order_                                                                                                                                                                                                                                                                               |
| `color_way`        | VARCHAR(255)  | Colour(s) _inherits from order_                                                                                                                                                                                                                                                                               |
| `item_description` | VARCHAR(255)  | Item Description / Fabrication _inherits from order_                                                                                                                                                                                                                                                          |
| `season`           | VARCHAR(80)   | Season _inherits from order_; one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional                                                                                                                                                                                                             |
| `size_range`       | VARCHAR(255)  | Size Range _inherits from order_                                                                                                                                                                                                                                                                              |
| `send_date`        | DATE          | Sending Date                                                                                                                                                                                                                                                                                                  |
| `courier`          | VARCHAR(255)  | Courier                                                                                                                                                                                                                                                                                                       |
| `awb_no`           | VARCHAR(255)  | AWB / Tracking No.                                                                                                                                                                                                                                                                                            |
| `buyer_rcv_date`   | DATE          | Buyer / CMT RCV Date                                                                                                                                                                                                                                                                                          |
| `comment`          | VARCHAR(80)   | Buyer Comment one of: Pending, Apvd, AWC, Not Apvd, Resubmit; default "Pending"                                                                                                                                                                                                                               |
| `buyer_feedback`   | TEXT          | Buyer Feedback / Comments                                                                                                                                                                                                                                                                                     |
| `next_stage`       | VARCHAR(80)   | Next Stage one of: Proto Sample, Accessories / Main Label, 1st Fit Sample, 2nd Fit Sample, 3rd Fit Sample, 4th Fit Sample, 1st Lab Dip, 2nd Lab Dip, 1st Knit Down, 2nd Knit Down, PP Sample, 2nd PP Sample, 3rd PP Sample, TOP Sample, Salesman / Showroom Sample, Photo Sample, Shipment Sample             |
| `next_due`         | DATE          | Next Due Date                                                                                                                                                                                                                                                                                                 |
| `attachment`       | JSON          | Attachment (comment sheet / photo) {name,size,type,url}                                                                                                                                                                                                                                                       |
| `notes`            | TEXT          | Notes                                                                                                                                                                                                                                                                                                         |

### Child table `samples_sizes` Sample Size Breakdown

| Column        | Type          | Notes                               |
| ------------- | ------------- | ----------------------------------- |
| `samples_id`  | VARCHAR(40)   | FK → samples.id (ON DELETE CASCADE) |
| `line_no`     | INT           | row order                           |
| `style`       | VARCHAR(255)  | Style                               |
| `color`       | VARCHAR(255)  | Colour                              |
| `item`        | VARCHAR(255)  | Item                                |
| `qty`         | DECIMAL(18,3) | Garments Qty                        |
| `sample_type` | VARCHAR(255)  | Sample Type                         |
| `s_x_s`       | DECIMAL(18,3) | XS                                  |
| `s_s`         | DECIMAL(18,3) | S                                   |
| `s_m`         | DECIMAL(18,3) | M                                   |
| `s_l`         | DECIMAL(18,3) | L                                   |
| `s_x_l`       | DECIMAL(18,3) | XL                                  |
| `s_x_x_l`     | DECIMAL(18,3) | XXL                                 |
| `s3_x_l`      | DECIMAL(18,3) | 3XL                                 |
| `s4_x_l`      | DECIMAL(18,3) | 4XL                                 |
| `s1_x`        | DECIMAL(18,3) | 1X                                  |
| `s2_x`        | DECIMAL(18,3) | 2X                                  |
| `s3_x`        | DECIMAL(18,3) | 3X                                  |

## Shipments & Export Documents `shipments`

_Module: BD Office · REST: `/shipments` · number: `shipNo` = SHIP-00001…_

| Column            | Type          | Rules / notes                                                                                                                                   |
| ----------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `ship_no`         | VARCHAR(255)  | Shipment No.                                                                                                                                    |
| `order_id`        | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders                                                                                  |
| `invoice_no`      | VARCHAR(255)  | Invoice No.                                                                                                                                     |
| `invoice_date`    | DATE          | Invoice Date                                                                                                                                    |
| `status`          | VARCHAR(80)   | Status one of: Planned, Booked, Shipped, In Transit, Delivered, Cancelled; default "Planned"                                                    |
| `docs_status`     | VARCHAR(80)   | Docs Status one of: Pending, Docs Sent, Docs Received, Released; default "Pending"                                                              |
| `buyer_id`        | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                                                                                             |
| `consignee`       | VARCHAR(255)  | Consignee _inherits from order_                                                                                                                 |
| `notify_party`    | VARCHAR(255)  | Notify Party _inherits from order_                                                                                                              |
| `shipment_mode`   | VARCHAR(80)   | Shipment Mode _inherits from order_; one of: Ship (Sea), Air, Sea-Air, Courier, Road                                                            |
| `incoterm`        | VARCHAR(80)   | Incoterm _inherits from order_; one of: FOB, CIF, CFR, EXW, FCA, DAP, DDP, CNF; default "FOB"                                                   |
| `currency`        | VARCHAR(80)   | Currency _inherits from order_; one of: USD, BDT, EUR, GBP; default "USD"                                                                       |
| `payment_terms`   | VARCHAR(80)   | Payment Terms _inherits from order_; one of: LC at sight, LC 60 days, LC 90 days, TT in advance, TT 30 days, TT 60 days, Net 30, Net 45, Net 60 |
| `port_loading`    | VARCHAR(255)  | Port of Loading _inherits from order_; default "Chattogram, Bangladesh"                                                                         |
| `port_discharge`  | VARCHAR(255)  | Port of Discharge _inherits from order_                                                                                                         |
| `factory_id`      | VARCHAR(40)   | Factory _inherits from order_; FK → factories                                                                                                   |
| `total_qty`       | DECIMAL(18,3) | Order Qty _inherits from order_                                                                                                                 |
| `booking_no`      | VARCHAR(255)  | Booking No.                                                                                                                                     |
| `forwarder`       | VARCHAR(255)  | Forwarder / CNF                                                                                                                                 |
| `vessel_name`     | VARCHAR(255)  | Vessel / Flight                                                                                                                                 |
| `voyage_no`       | VARCHAR(255)  | Voyage No.                                                                                                                                      |
| `ex_factory_date` | DATE          | Ex-factory Date                                                                                                                                 |
| `etd`             | DATE          | ETD                                                                                                                                             |
| `eta`             | DATE          | ETA                                                                                                                                             |
| `bl_no`           | VARCHAR(255)  | B/L / AWB No.                                                                                                                                   |
| `container_no`    | VARCHAR(255)  | Container No.                                                                                                                                   |
| `seal_no`         | VARCHAR(255)  | Seal No.                                                                                                                                        |
| `cartons`         | DECIMAL(18,3) | Total Cartons                                                                                                                                   |
| `gross_weight`    | DECIMAL(18,3) | Gross Weight (kg)                                                                                                                               |
| `net_weight`      | DECIMAL(18,3) | Net Weight (kg)                                                                                                                                 |
| `cbm`             | DECIMAL(18,3) | CBM                                                                                                                                             |
| `shipped_qty`     | DECIMAL(18,3) | Shipped Qty _computed_                                                                                                                          |
| `shipped_value`   | DECIMAL(18,2) | Shipped Value _computed_                                                                                                                        |
| `short_qty`       | DECIMAL(18,3) | Short Qty _computed_                                                                                                                            |
| `excess_qty`      | DECIMAL(18,3) | Excess Qty _computed_                                                                                                                           |
| `cancel_qty`      | DECIMAL(18,3) | Cancel Qty                                                                                                                                      |
| `remarks`         | TEXT          | Remarks                                                                                                                                         |

### Child table `shipments_lines` Packing / Invoice Lines

| Column         | Type          | Notes                                 |
| -------------- | ------------- | ------------------------------------- |
| `shipments_id` | VARCHAR(40)   | FK → shipments.id (ON DELETE CASCADE) |
| `line_no`      | INT           | row order                             |
| `style`        | VARCHAR(255)  | Style                                 |
| `color`        | VARCHAR(255)  | Colour                                |
| `description`  | VARCHAR(255)  | Description                           |
| `cartons`      | DECIMAL(18,3) | Cartons                               |
| `qty`          | DECIMAL(18,3) | Qty (pcs)                             |
| `unit_price`   | DECIMAL(18,2) | Unit Price                            |
| `amount`       | DECIMAL(18,2) | Amount _computed_                     |

## Style Master `styles`

_Module: BD Office · REST: `/styles` · number: `code` = STY-0001…_

| Column        | Type         | Rules / notes                                                                                                               |
| ------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `code`        | VARCHAR(255) | Style Code                                                                                                                  |
| `style_no`    | VARCHAR(255) | Buyer Style No. required                                                                                                    |
| `description` | VARCHAR(255) | Description                                                                                                                 |
| `buyer_id`    | VARCHAR(40)  | Buyer FK → buyers                                                                                                           |
| `brand`       | VARCHAR(255) | Brand                                                                                                                       |
| `season`      | VARCHAR(80)  | Season one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional                                                  |
| `year`        | VARCHAR(80)  | Year one of: 2025, 2026, 2027, 2028                                                                                         |
| `category`    | VARCHAR(80)  | Category one of: Top, Tank Top, Tube Top, Sweater, Cardigan, Dress, Maxi Dress, Skirt, Pant, Short, Set / Co-ord, Accessory |
| `image`       | MEDIUMTEXT   | Style Picture                                                                                                               |
| `content`     | VARCHAR(255) | Content                                                                                                                     |
| `gauge`       | VARCHAR(80)  | Gauge one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                                                                          |
| `yarn_ends`   | VARCHAR(255) | Yarn / Ends                                                                                                                 |
| `stitch`      | VARCHAR(255) | Stitch                                                                                                                      |
| `og_weight`   | VARCHAR(255) | OG Weight                                                                                                                   |
| `fit`         | VARCHAR(255) | Fit                                                                                                                         |
| `colorways`   | VARCHAR(255) | Colourways                                                                                                                  |
| `size_range`  | VARCHAR(255) | Size Range                                                                                                                  |
| `base_size`   | VARCHAR(255) | Base Size (grading)                                                                                                         |
| `status`      | VARCHAR(80)  | Status one of: Active, Inactive; default "Active"                                                                           |
| `notes`       | TEXT         | Notes                                                                                                                       |

## Tech Packs `techpacks`

_Module: BD Office · REST: `/tech-packs` · number: `tpNo` = TP-00001…_

| Column              | Type         | Rules / notes                                                                                     |
| ------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| `tp_no`             | VARCHAR(255) | Tech Pack No.                                                                                     |
| `order_id`          | VARCHAR(40)  | Order / PO required; **FK → orders** (order link); FK → orders                                    |
| `version`           | VARCHAR(255) | Version default "V1"                                                                              |
| `date`              | DATE         | Date                                                                                              |
| `status`            | VARCHAR(80)  | Status one of: Draft, Issued, Revised, Approved, Cancelled; default "Draft"                       |
| `td`                | VARCHAR(255) | TD (Technical Designer)                                                                           |
| `ref_no`            | VARCHAR(255) | Ref                                                                                               |
| `buyer_id`          | VARCHAR(40)  | Buyer / Customer _inherits from order_; FK → buyers                                               |
| `brand`             | VARCHAR(255) | Brand / Label _inherits from order_                                                               |
| `season`            | VARCHAR(80)  | Season _inherits from order_; one of: Spring, Summer, Fall, Winter, Holiday, Resort, Transitional |
| `year`              | VARCHAR(80)  | Year _inherits from order_; one of: 2025, 2026, 2027, 2028                                        |
| `style_no`          | VARCHAR(255) | Style No. _inherits from order_                                                                   |
| `item_description`  | VARCHAR(255) | Item Description / Fabrication _inherits from order_                                              |
| `content`           | VARCHAR(255) | Content / Composition _inherits from order_                                                       |
| `gauge`             | VARCHAR(80)  | Gauge _inherits from order_; one of: 3GG, 5GG, 7GG, 9GG, 12GG, 14GG, 16GG                         |
| `yarn_count`        | VARCHAR(255) | Yarn Count / Ends _inherits from order_                                                           |
| `stitch`            | VARCHAR(255) | Stitch _inherits from order_                                                                      |
| `og_weight`         | VARCHAR(255) | OG Weight _inherits from order_                                                                   |
| `fit`               | VARCHAR(255) | Fit _inherits from order_                                                                         |
| `color_way`         | VARCHAR(255) | Colour(s) _inherits from order_                                                                   |
| `pantone`           | VARCHAR(255) | Pantone _inherits from order_                                                                     |
| `size_range`        | VARCHAR(255) | Size Range _inherits from order_                                                                  |
| `sketch_front`      | MEDIUMTEXT   | Front Sketch                                                                                      |
| `sketch_back`       | MEDIUMTEXT   | Back Sketch                                                                                       |
| `detail_image`      | MEDIUMTEXT   | Detail / Close-up                                                                                 |
| `neckline`          | VARCHAR(255) | Neckline                                                                                          |
| `shoulder`          | VARCHAR(255) | Shoulder / Strap                                                                                  |
| `armhole`           | VARCHAR(255) | Armhole / Sleeve                                                                                  |
| `body_construction` | VARCHAR(255) | Body Construction                                                                                 |
| `hem`               | VARCHAR(255) | Hem / Bottom                                                                                      |
| `cuff`              | VARCHAR(255) | Cuff                                                                                              |
| `rib_details`       | VARCHAR(255) | Rib Details                                                                                       |
| `closure`           | VARCHAR(255) | Closure / Buttons / Hardware                                                                      |
| `seams`             | VARCHAR(255) | Seams / Linking                                                                                   |
| `wash_finish`       | VARCHAR(255) | Wash / Finishing                                                                                  |
| `knit_down_notes`   | TEXT         | Knit-down Notes                                                                                   |
| `fold_method`       | VARCHAR(255) | Fold Method                                                                                       |
| `poly_bag`          | VARCHAR(255) | Poly Bag Spec                                                                                     |
| `carton_spec`       | VARCHAR(255) | Carton Spec                                                                                       |
| `country_of_origin` | VARCHAR(255) | Country of Origin default "Bangladesh"                                                            |
| `care_instructions` | TEXT         | Care Instructions                                                                                 |
| `label_notes`       | TEXT         | Label Notes                                                                                       |
| `notes`             | TEXT         | General Notes                                                                                     |

### Child table `techpacks_colorways` Colourways

| Column             | Type          | Notes                                 |
| ------------------ | ------------- | ------------------------------------- |
| `techpacks_id`     | VARCHAR(40)   | FK → techpacks.id (ON DELETE CASCADE) |
| `line_no`          | INT           | row order                             |
| `color`            | VARCHAR(255)  | Colour                                |
| `pantone`          | VARCHAR(255)  | Pantone                               |
| `yarn_composition` | VARCHAR(255)  | Yarn Composition                      |
| `yarn_ref`         | VARCHAR(255)  | Yarn Ref                              |
| `stripe_repeat`    | VARCHAR(255)  | Stripe / Pattern Repeat               |
| `qty_ratio`        | DECIMAL(18,3) | Qty Ratio %                           |

### Child table `techpacks_construction` Construction Details

| Column         | Type         | Notes                                 |
| -------------- | ------------ | ------------------------------------- |
| `techpacks_id` | VARCHAR(40)  | FK → techpacks.id (ON DELETE CASCADE) |
| `line_no`      | INT          | row order                             |
| `area`         | VARCHAR(255) | Area                                  |
| `detail`       | VARCHAR(255) | Detail                                |
| `technique`    | VARCHAR(255) | Stitch / Technique                    |
| `tolerance`    | VARCHAR(255) | Tolerance                             |
| `notes`        | VARCHAR(255) | Notes                                 |

### Child table `techpacks_trims` Trims & Labels

| Column         | Type          | Notes                                                                                            |
| -------------- | ------------- | ------------------------------------------------------------------------------------------------ |
| `techpacks_id` | VARCHAR(40)   | FK → techpacks.id (ON DELETE CASCADE)                                                            |
| `line_no`      | INT           | row order                                                                                        |
| `type`         | VARCHAR(80)   | Type one of: Label, Button, Zipper, Hang Tag, Poly Bag, Carton, Hardware, Thread, Sticker, Other |
| `description`  | VARCHAR(255)  | Description                                                                                      |
| `supplier_id`  | VARCHAR(40)   | Supplier FK → suppliers                                                                          |
| `color`        | VARCHAR(255)  | Colour                                                                                           |
| `placement`    | VARCHAR(255)  | Placement                                                                                        |
| `qty_per_pc`   | DECIMAL(18,3) | Qty / Pc                                                                                         |
| `unit`         | VARCHAR(255)  | Unit                                                                                             |

### Child table `techpacks_revisions` Revision History

| Column         | Type         | Notes                                 |
| -------------- | ------------ | ------------------------------------- |
| `techpacks_id` | VARCHAR(40)  | FK → techpacks.id (ON DELETE CASCADE) |
| `line_no`      | INT          | row order                             |
| `date`         | DATE         | Date                                  |
| `rev`          | VARCHAR(255) | Rev                                   |
| `change`       | VARCHAR(255) | Change                                |
| `by`           | VARCHAR(255) | By                                    |

## Time & Action Calendars `tna`

_Module: BD Office · REST: `/tna` · number: `tnaNo` = TNA-00001…_

| Column            | Type          | Rules / notes                                                  |
| ----------------- | ------------- | -------------------------------------------------------------- |
| `tna_no`          | VARCHAR(255)  | TNA No.                                                        |
| `order_id`        | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders |
| `notes`           | TEXT          | Notes                                                          |
| `buyer_id`        | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers            |
| `style_no`        | VARCHAR(255)  | Style No. _inherits from order_                                |
| `shipment_date`   | DATE          | Buyer Shipment Date _inherits from order_                      |
| `factory_ex_date` | DATE          | Factory Ex-factory Date _inherits from order_                  |
| `factory_id`      | VARCHAR(40)   | Factory _inherits from order_; FK → factories                  |
| `progress`        | DECIMAL(18,3) | Completed % _computed_                                         |
| `delayed`         | DECIMAL(18,3) | Delayed Tasks _computed_                                       |

### Child table `tna_tasks` Tasks

| Column         | Type         | Notes                                                                            |
| -------------- | ------------ | -------------------------------------------------------------------------------- |
| `tna_id`       | VARCHAR(40)  | FK → tna.id (ON DELETE CASCADE)                                                  |
| `line_no`      | INT          | row order                                                                        |
| `task`         | VARCHAR(255) | Task / Milestone                                                                 |
| `owner`        | VARCHAR(80)  | Responsible one of: US Office, BD Office, Factory, Sourcing, QC, Accounts, Buyer |
| `planned_date` | DATE         | Planned Date                                                                     |
| `actual_date`  | DATE         | Actual Date                                                                      |
| `remarks`      | VARCHAR(255) | Remarks                                                                          |

## Attendance `attendance`

_Module: HR & Payroll · REST: `/attendance`_

| Column        | Type          | Rules / notes                                                                    |
| ------------- | ------------- | -------------------------------------------------------------------------------- |
| `date`        | DATE          | Date required                                                                    |
| `employee_id` | VARCHAR(40)   | Employee required; FK → employees                                                |
| `in_time`     | VARCHAR(255)  | In Time                                                                          |
| `out_time`    | VARCHAR(255)  | Out Time                                                                         |
| `ot_hours`    | DECIMAL(18,3) | OT Hours                                                                         |
| `status`      | VARCHAR(80)   | Status one of: Present, Absent, Late, Leave, Holiday, Weekend; default "Present" |
| `remarks`     | VARCHAR(255)  | Remarks                                                                          |

## Bank Accounts `bank_accounts`

_Module: Accounts & Bank · REST: `/bank-accounts`_

| Column            | Type          | Rules / notes                                      |
| ----------------- | ------------- | -------------------------------------------------- |
| `account_holder`  | VARCHAR(255)  | Account Holder Name required                       |
| `bank_name`       | VARCHAR(255)  | Bank Name required                                 |
| `account_number`  | VARCHAR(255)  | Account Number required                            |
| `branch`          | VARCHAR(255)  | Branch Name                                        |
| `routing`         | VARCHAR(255)  | Routing / Swift Number                             |
| `currency`        | VARCHAR(80)   | Currency one of: USD, BDT, EUR, GBP; default "USD" |
| `opening_balance` | DECIMAL(18,2) | Opening Balance                                    |
| `status`          | VARCHAR(80)   | Status one of: Active, Inactive; default "Active"  |

## Deposit / Withdraw / Transfer `bank_transactions`

_Module: Accounts & Bank · REST: `/bank-transactions` · number: `txnNo` = BTX-00001…_

| Column         | Type          | Rules / notes                                                                                                           |
| -------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `txn_no`       | VARCHAR(255)  | Txn No.                                                                                                                 |
| `type`         | VARCHAR(80)   | Transfer Type required; one of: Deposit, Withdraw, Bank to Bank Transfer, Cash to Bank, Bank to Cash; default "Deposit" |
| `date`         | DATE          | Date required                                                                                                           |
| `bank_from_id` | VARCHAR(40)   | Bank From FK → bank_accounts                                                                                            |
| `bank_to_id`   | VARCHAR(40)   | Bank To FK → bank_accounts                                                                                              |
| `amount`       | DECIMAL(18,2) | Amount required                                                                                                         |
| `note`         | TEXT          | Note                                                                                                                    |

## Cash in Hand (Adjustments) `cash_adjustments`

_Module: Accounts & Bank · REST: `/cash-in-hand` · number: `txnNo` = CSH-00001…_

| Column        | Type          | Rules / notes                                     |
| ------------- | ------------- | ------------------------------------------------- |
| `txn_no`      | VARCHAR(255)  | Txn No.                                           |
| `type`        | VARCHAR(80)   | Type required; one of: Cash Increase, Cash Reduce |
| `amount`      | DECIMAL(18,2) | Amount required                                   |
| `note`        | VARCHAR(255)  | Note                                              |
| `date`        | DATE          | Adjustment Date required                          |
| `description` | TEXT          | Description                                       |

## Cheque Register `cheques`

_Module: Accounts & Bank · REST: `/cheques` · number: `chqNo` = CHQ-00001…_

| Column          | Type          | Rules / notes                                                               |
| --------------- | ------------- | --------------------------------------------------------------------------- |
| `chq_no`        | VARCHAR(255)  | Register No.                                                                |
| `cheque_number` | VARCHAR(255)  | Cheque Number required                                                      |
| `issue_date`    | DATE          | Issue Date                                                                  |
| `direction`     | VARCHAR(80)   | Income / Expense required; one of: Income, Expense                          |
| `party_name`    | VARCHAR(255)  | Party Name                                                                  |
| `bank_id`       | VARCHAR(40)   | Bank FK → bank_accounts                                                     |
| `amount`        | DECIMAL(18,2) | Amount required                                                             |
| `cheque_type`   | VARCHAR(255)  | Type default "Account Payee"                                                |
| `status`        | VARCHAR(80)   | Status one of: Unused, Issued, Passed, Bounced, Cancelled; default "Unused" |
| `remarks`       | TEXT          | Remarks                                                                     |

## Credit Vouchers (Money In) `credit_vouchers`

_Module: Accounts & Bank · REST: `/credit-vouchers` · number: `billNo` = CV-00001…_

| Column           | Type          | Rules / notes                                                                                               |
| ---------------- | ------------- | ----------------------------------------------------------------------------------------------------------- |
| `bill_no`        | VARCHAR(255)  | Bill No.                                                                                                    |
| `voucher_no`     | VARCHAR(255)  | Credit Voucher No.                                                                                          |
| `party_type`     | VARCHAR(80)   | Party Type required; one of: Buyer, Supplier; default "Buyer"                                               |
| `party_id`       | VARCHAR(40)   | Party required; FK → buyers / suppliers (by party_type)                                                     |
| `bill_date`      | DATE          | Bill Date required                                                                                          |
| `payment_type`   | VARCHAR(80)   | Payment Type one of: Advance Payment, Due Bill, Order Payment, Commission, Other; default "Advance Payment" |
| `payment_method` | VARCHAR(80)   | Payment Method required; one of: Cash, Bank, Cheque, Mobile Banking, LC; default "Bank"                     |
| `bank_id`        | VARCHAR(40)   | Bank Account FK → bank_accounts                                                                             |
| `category_id`    | VARCHAR(40)   | Income Category FK → income_categories                                                                      |
| `order_id`       | VARCHAR(40)   | Order (optional) FK → orders                                                                                |
| `amount`         | DECIMAL(18,2) | Credit Amount required                                                                                      |
| `transaction_by` | VARCHAR(255)  | Transaction By                                                                                              |
| `remarks`        | TEXT          | Remarks                                                                                                     |

## Currencies `currencies`

_Module: Administration · REST: `/currencies`_

| Column       | Type          | Rules / notes                                     |
| ------------ | ------------- | ------------------------------------------------- |
| `name`       | VARCHAR(255)  | Name required                                     |
| `code`       | VARCHAR(255)  | Code required                                     |
| `symbol`     | VARCHAR(255)  | Symbol required                                   |
| `position`   | VARCHAR(80)   | Position one of: Before amount, After amount      |
| `rate`       | DECIMAL(18,3) | Rate (vs USD) default 1                           |
| `is_default` | BOOLEAN       | Default currency                                  |
| `status`     | VARCHAR(80)   | Status one of: Active, Inactive; default "Active" |

## Daily Production Report `daily_production`

_Module: Factory · REST: `/daily-production` · number: `prodNo` = DPR-00001…_

| Column        | Type          | Rules / notes                                                  |
| ------------- | ------------- | -------------------------------------------------------------- |
| `prod_no`     | VARCHAR(255)  | Report No.                                                     |
| `order_id`    | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders |
| `date`        | DATE          | Production Date required                                       |
| `line`        | VARCHAR(255)  | Line / Unit                                                    |
| `total_today` | DECIMAL(18,3) | Total Output Today _computed_                                  |
| `remarks`     | TEXT          | Remarks                                                        |
| `buyer_id`    | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers            |
| `style_no`    | VARCHAR(255)  | Style No. _inherits from order_                                |
| `color_way`   | VARCHAR(255)  | Colour(s) _inherits from order_                                |
| `factory_id`  | VARCHAR(40)   | Factory _inherits from order_; FK → factories                  |
| `total_qty`   | DECIMAL(18,3) | Order Qty _inherits from order_                                |

### Child table `daily_production_stages` Stage-wise Production

| Column                | Type          | Notes                                                                                                                                      |
| --------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `daily_production_id` | VARCHAR(40)   | FK → daily_production.id (ON DELETE CASCADE)                                                                                               |
| `line_no`             | INT           | row order                                                                                                                                  |
| `stage`               | VARCHAR(80)   | Stage one of: Yarn In-house, Knitting, Linking, Cutting, Print / Emb., Input, Sewing / Output, Mending, Washing, Finishing, Poly / Packing |
| `daily`               | DECIMAL(18,3) | Today / Daily                                                                                                                              |
| `total`               | DECIMAL(18,3) | Total (TTL)                                                                                                                                |
| `balance`             | DECIMAL(18,3) | Balance _computed_                                                                                                                         |
| `received`            | DECIMAL(18,3) | Received (Print/Emb)                                                                                                                       |
| `remarks`             | VARCHAR(255)  | Remarks                                                                                                                                    |

## Debit Vouchers (Money Out) `debit_vouchers`

_Module: Accounts & Bank · REST: `/debit-vouchers` · number: `billNo` = DV-00001…_

| Column           | Type          | Rules / notes                                                                                                                          |
| ---------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `bill_no`        | VARCHAR(255)  | Bill No.                                                                                                                               |
| `voucher_no`     | VARCHAR(255)  | Debit Voucher No.                                                                                                                      |
| `party_type`     | VARCHAR(80)   | Party Type one of: Buyer, Supplier; default "Buyer"                                                                                    |
| `party_id`       | VARCHAR(40)   | Party FK → buyers / suppliers (by party_type)                                                                                          |
| `bill_date`      | DATE          | Bill Date required                                                                                                                     |
| `expense_for`    | VARCHAR(80)   | Payment Purpose required; one of: Supplier Payment, Daily Expense, Transport, Salary, Advance Withdraw, Rent / Utility, Courier, Other |
| `category_id`    | VARCHAR(40)   | Expense Category FK → expense_categories                                                                                               |
| `payment_type`   | VARCHAR(80)   | Payment Type one of: Advance Payment, Due Bill, Order Payment, Commission, Other; default "Due Bill"                                   |
| `payment_method` | VARCHAR(80)   | Payment Method required; one of: Cash, Bank, Cheque, Mobile Banking, LC; default "Cash"                                                |
| `bank_id`        | VARCHAR(40)   | Bank Account FK → bank_accounts                                                                                                        |
| `order_id`       | VARCHAR(40)   | Order (optional) FK → orders                                                                                                           |
| `amount`         | DECIMAL(18,2) | Debit Amount required                                                                                                                  |
| `particulars`    | VARCHAR(255)  | Particulars                                                                                                                            |
| `transaction_by` | VARCHAR(255)  | Transaction By                                                                                                                         |
| `remarks`        | TEXT          | Remarks                                                                                                                                |

## Designations `designations`

_Module: HR & Payroll · REST: `/designations`_

| Column        | Type         | Rules / notes             |
| ------------- | ------------ | ------------------------- |
| `name`        | VARCHAR(255) | Designation Name required |
| `description` | TEXT         | Description               |

## Employees `employees`

_Module: HR & Payroll · REST: `/employees` · number: `empCode` = EMP-0001…_

| Column              | Type          | Rules / notes                                                                                       |
| ------------------- | ------------- | --------------------------------------------------------------------------------------------------- |
| `emp_code`          | VARCHAR(255)  | Employee ID                                                                                         |
| `name`              | VARCHAR(255)  | Full Name required                                                                                  |
| `phone`             | VARCHAR(30)   | Phone Number required                                                                               |
| `email`             | VARCHAR(254)  | Email                                                                                               |
| `gender`            | VARCHAR(80)   | Gender one of: Male, Female, Other                                                                  |
| `birth_date`        | DATE          | Birth Date                                                                                          |
| `address`           | TEXT          | Address                                                                                             |
| `photo`             | MEDIUMTEXT    | Photo                                                                                               |
| `emergency_contact` | VARCHAR(255)  | Emergency Contact                                                                                   |
| `joining_date`      | DATE          | Joining Date required                                                                               |
| `designation_id`    | VARCHAR(40)   | Designation required; FK → designations                                                             |
| `department`        | VARCHAR(80)   | Department one of: US Office, BD Office, Merchandising, Sourcing, QC, Accounts, HR & Admin, Factory |
| `employment_type`   | VARCHAR(80)   | Employment Type one of: Permanent, Probation, Contractual, Part-time, Intern                        |
| `status`            | VARCHAR(80)   | Status one of: Active, On Leave, Resigned, Terminated; default "Active"                             |
| `bank_account_no`   | VARCHAR(255)  | Bank / Mobile Account                                                                               |
| `basic`             | DECIMAL(18,2) | Basic Salary                                                                                        |
| `house_rent`        | DECIMAL(18,2) | House Rent                                                                                          |
| `medical`           | DECIMAL(18,2) | Medical                                                                                             |
| `conveyance`        | DECIMAL(18,2) | Conveyance                                                                                          |
| `mobile`            | DECIMAL(18,2) | Mobile Allowance                                                                                    |
| `gross_salary`      | DECIMAL(18,2) | Gross Salary _computed_                                                                             |
| `nid_number`        | VARCHAR(255)  | NID / Passport No.                                                                                  |
| `nid_front`         | JSON          | NID / Passport (front) {name,size,type,url}                                                         |
| `nid_back`          | JSON          | NID / Passport back (optional) {name,size,type,url}                                                 |

## Expense Categories `expense_categories`

_Module: Accounts & Bank · REST: `/expense-categories`_

| Column        | Type         | Rules / notes                                     |
| ------------- | ------------ | ------------------------------------------------- |
| `name`        | VARCHAR(255) | Category Name required                            |
| `status`      | VARCHAR(80)  | Status one of: Active, Inactive; default "Active" |
| `description` | TEXT         | Description                                       |

## Income Categories `income_categories`

_Module: Accounts & Bank · REST: `/income-categories`_

| Column        | Type         | Rules / notes                                     |
| ------------- | ------------ | ------------------------------------------------- |
| `name`        | VARCHAR(255) | Category Name required                            |
| `status`      | VARCHAR(80)  | Status one of: Active, Inactive; default "Active" |
| `description` | TEXT         | Description                                       |

## Leave Requests `leaves`

_Module: HR & Payroll · REST: `/leave-requests` · number: `leaveNo` = LV-0001…_

| Column        | Type          | Rules / notes                                                               |
| ------------- | ------------- | --------------------------------------------------------------------------- |
| `leave_no`    | VARCHAR(255)  | Leave No.                                                                   |
| `employee_id` | VARCHAR(40)   | Employee required; FK → employees                                           |
| `type`        | VARCHAR(80)   | Leave Type required; one of: Casual, Sick, Annual, Maternity, Unpaid, Other |
| `from_date`   | DATE          | From required                                                               |
| `to_date`     | DATE          | To required                                                                 |
| `days`        | DECIMAL(18,3) | Days _computed_                                                             |
| `status`      | VARCHAR(80)   | Status one of: Pending, Approved, Rejected; default "Pending"               |
| `approved_by` | VARCHAR(255)  | Approved By                                                                 |
| `reason`      | TEXT          | Reason                                                                      |

## Material Requisitions `material_requisitions`

_Module: Factory · REST: `/material-requisitions` · number: `reqNo` = REQ-00001…_

| Column         | Type         | Rules / notes                                                                      |
| -------------- | ------------ | ---------------------------------------------------------------------------------- |
| `req_no`       | VARCHAR(255) | Requisition No.                                                                    |
| `order_id`     | VARCHAR(40)  | Order / PO required; **FK → orders** (order link); FK → orders                     |
| `date`         | DATE         | Date                                                                               |
| `requested_by` | VARCHAR(255) | Requested By                                                                       |
| `status`       | VARCHAR(80)  | Status one of: Ordered, Partially Received, Received, Cancelled; default "Ordered" |
| `remarks`      | TEXT         | Remarks                                                                            |
| `style_no`     | VARCHAR(255) | Style No. _inherits from order_                                                    |
| `factory_id`   | VARCHAR(40)  | Factory _inherits from order_; FK → factories                                      |

### Child table `material_requisitions_items` Items

| Column                     | Type          | Notes                                                                                    |
| -------------------------- | ------------- | ---------------------------------------------------------------------------------------- |
| `material_requisitions_id` | VARCHAR(40)   | FK → material_requisitions.id (ON DELETE CASCADE)                                        |
| `line_no`                  | INT           | row order                                                                                |
| `type`                     | VARCHAR(80)   | Type one of: Yarn, Trim, Label, Button / Hardware, Thread, Packing, Poly / Carton, Other |
| `item`                     | VARCHAR(255)  | Item                                                                                     |
| `color`                    | VARCHAR(255)  | Colour                                                                                   |
| `unit`                     | VARCHAR(255)  | Unit                                                                                     |
| `req_qty`                  | DECIMAL(18,3) | Required Qty                                                                             |
| `issued_qty`               | DECIMAL(18,3) | Issued Qty                                                                               |
| `balance`                  | DECIMAL(18,3) | Balance _computed_                                                                       |

## Production Plans & Milestones `production_plans`

_Module: Factory · REST: `/production-plans` · number: `planNo` = PLN-00001…_

| Column                  | Type          | Rules / notes                                                          |
| ----------------------- | ------------- | ---------------------------------------------------------------------- |
| `plan_no`               | VARCHAR(255)  | Plan No.                                                               |
| `order_id`              | VARCHAR(40)   | Order / PO required; **FK → orders** (order link); FK → orders         |
| `line`                  | VARCHAR(255)  | Line / Unit                                                            |
| `machines`              | DECIMAL(18,3) | Machines Allocated                                                     |
| `daily_target`          | DECIMAL(18,3) | Daily Target (pcs)                                                     |
| `start_date`            | DATE          | Start Date                                                             |
| `end_date`              | DATE          | End Date                                                               |
| `status`                | VARCHAR(80)   | Status one of: Planned, Running, Completed, On Hold; default "Planned" |
| `buyer_id`              | VARCHAR(40)   | Buyer / Customer _inherits from order_; FK → buyers                    |
| `style_no`              | VARCHAR(255)  | Style No. _inherits from order_                                        |
| `factory_id`            | VARCHAR(40)   | Factory _inherits from order_; FK → factories                          |
| `total_qty`             | DECIMAL(18,3) | Order Qty _inherits from order_                                        |
| `factory_ex_date`       | DATE          | Factory Ex-factory Date _inherits from order_                          |
| `yarn_inhouse_plan`     | DATE          | Bulk Yarn In-house (plan)                                              |
| `knitting_start_plan`   | DATE          | Knitting Start (plan)                                                  |
| `linking_start_plan`    | DATE          | Linking Start (plan)                                                   |
| `finishing_start_plan`  | DATE          | Finishing Start (plan)                                                 |
| `final_inspection_plan` | DATE          | Final Inspection (plan)                                                |
| `ex_factory_plan`       | DATE          | Ex-factory (plan)                                                      |
| `yarn_inhouse_date`     | DATE          | Bulk Yarn Inhoused Date                                                |
| `knitting_start`        | DATE          | Knitting Start                                                         |
| `linking_start`         | DATE          | Linking Start                                                          |
| `finishing_start`       | DATE          | Finishing Start                                                        |
| `final_inspection_date` | DATE          | Final Inspection Date                                                  |
| `ex_factory_date`       | DATE          | Ex-factory Date                                                        |
| `remarks`               | TEXT          | Remarks                                                                |

## Payroll / Salary Sheet `salaries`

_Module: HR & Payroll · REST: `/salary-sheet` · number: `payNo` = PAY-00001…_

| Column           | Type          | Rules / notes                                                                                                                   |
| ---------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `pay_no`         | VARCHAR(255)  | Payslip No.                                                                                                                     |
| `employee_id`    | VARCHAR(40)   | Employee required; FK → employees                                                                                               |
| `month`          | VARCHAR(80)   | Salary Month required; one of: January, February, March, April, May, June, July, August, September, October, November, December |
| `year`           | VARCHAR(80)   | Salary Year required; one of: 2025, 2026, 2027, 2028; default "2026"                                                            |
| `pay_date`       | DATE          | Pay Date                                                                                                                        |
| `payment_method` | VARCHAR(80)   | Payment Method one of: Cash, Bank, Cheque, Mobile Banking, LC                                                                   |
| `status`         | VARCHAR(80)   | Status one of: Due, Partial, Paid; default "Due"                                                                                |
| `basic`          | DECIMAL(18,2) | Basic                                                                                                                           |
| `house_rent`     | DECIMAL(18,2) | House Rent                                                                                                                      |
| `medical`        | DECIMAL(18,2) | Medical                                                                                                                         |
| `conveyance`     | DECIMAL(18,2) | Conveyance                                                                                                                      |
| `mobile`         | DECIMAL(18,2) | Mobile                                                                                                                          |
| `overtime`       | DECIMAL(18,2) | Overtime                                                                                                                        |
| `bonus`          | DECIMAL(18,2) | Bonus / Festival                                                                                                                |
| `gross_earn`     | DECIMAL(18,2) | Gross Earnings _computed_                                                                                                       |
| `tax_deduct`     | DECIMAL(18,2) | Income Tax (AIT)                                                                                                                |
| `pf_deduct`      | DECIMAL(18,2) | Provident Fund                                                                                                                  |
| `advance_deduct` | DECIMAL(18,2) | Advance Recovery                                                                                                                |
| `absent_deduct`  | DECIMAL(18,2) | Absent Deduction                                                                                                                |
| `total_deduct`   | DECIMAL(18,2) | Total Deductions _computed_                                                                                                     |
| `net_salary`     | DECIMAL(18,2) | Net Salary _computed_                                                                                                           |
| `paid_amount`    | DECIMAL(18,2) | Paid Amount                                                                                                                     |
| `due_salary`     | DECIMAL(18,2) | Due Salary _computed_                                                                                                           |
| `notes`          | TEXT          | Notes                                                                                                                           |

## Stock Ledger (Inventory) `stock_ledger`

_Module: Factory · REST: `/stock-ledger` · number: `txnNo` = STK-00001…_

| Column        | Type          | Rules / notes                                                                                 |
| ------------- | ------------- | --------------------------------------------------------------------------------------------- |
| `txn_no`      | VARCHAR(255)  | Txn No.                                                                                       |
| `date`        | DATE          | Date required                                                                                 |
| `item_type`   | VARCHAR(80)   | Item Type one of: Yarn, Trim, Label, Button / Hardware, Thread, Packing, Poly / Carton, Other |
| `item_name`   | VARCHAR(255)  | Item Name required                                                                            |
| `direction`   | VARCHAR(80)   | Direction required; one of: In, Out                                                           |
| `qty`         | DECIMAL(18,3) | Qty required                                                                                  |
| `unit`        | VARCHAR(255)  | Unit                                                                                          |
| `order_id`    | VARCHAR(40)   | Order / PO **FK → orders** (order link); FK → orders                                          |
| `supplier_id` | VARCHAR(40)   | Supplier FK → suppliers                                                                       |
| `ref`         | VARCHAR(255)  | Challan / Ref No.                                                                             |
| `remarks`     | TEXT          | Remarks                                                                                       |

## System Users `users`

_Module: Administration · REST: `/users`_

| Column         | Type         | Rules / notes                                                             |
| -------------- | ------------ | ------------------------------------------------------------------------- |
| `name`         | VARCHAR(255) | Full Name required                                                        |
| `phone`        | VARCHAR(30)  | Phone                                                                     |
| `email`        | VARCHAR(254) | User Name (Email) required                                                |
| `role`         | VARCHAR(80)  | Role required; one of: admin, us_office, bd_office, factory, accounts, hr |
| `department`   | VARCHAR(255) | Department                                                                |
| `status`       | VARCHAR(80)  | Status one of: Active, Inactive; default "Active"                         |
| `password`     | VARCHAR(255) | Password                                                                  |
| `photo`        | MEDIUMTEXT   | Upload Image                                                              |
| `avatar_color` | VARCHAR(255) | Avatar Colour (hex)                                                       |

## Other collections used by the app

| Collection      | Purpose                                   | Main columns                                                                                                                                                                                                   |
| --------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `notifications` | in-app notifications                      | id, type, title, message, roles[], user_id, link, entity, record_id, changes (JSON: [{label, from, to}]), actor_id, created_at; read state per user in `notification_reads(notification_id, user_id, read_at)` |
| `activity_logs` | audit trail                               | id, at, user_id, user_name, role, action, entity, record_id, record_label, changes (JSON), note                                                                                                                |
| `roles`         | permission matrix                         | role, entity_key, can_view, can_create, can_edit, can_delete, can_print, can_approve                                                                                                                           |
| `company`       | single row, drives the printed letterhead | name, short_name, tagline, us_office, bd_office, phone, us_phone, email, website, bin, tin, letterhead_note, logo                                                                                              |

## Relationship overview

`orders` is the hub: every table with an `order_id` column belongs to one order.

`negotiations`, `block_patterns`, `boms`, `bookings`, `btb_lcs`, `budgets`, `commission_invoices`, `compliance`, `costings`, `debit_credit_notes`, `documents`, `factory_quotations`, `inspections`, `lab_tests`, `measurements`, `pp_meetings`, `purchase_orders`, `sales_contracts`, `samples`, `shipments`, `techpacks`, `tna`, `daily_production`, `material_requisitions`, `production_plans`, `stock_ledger`.
