-- Farriz Buying House ERP — MySQL 8 / MariaDB schema (generated). Review types & indexes before production.
SET NAMES utf8mb4;

CREATE TABLE accessories (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(80) NULL,
  unit_id VARCHAR(40) NULL,
  price DECIMAL(18,2) NULL,
  status VARCHAR(80) NULL,
  description TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_accessories_unit_id FOREIGN KEY (unit_id) REFERENCES units(id)
);

CREATE TABLE buyers (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  code VARCHAR(255) NULL,
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(255) NULL,
  country VARCHAR(80) NULL,
  city VARCHAR(255) NULL,
  address TEXT NULL,
  logo MEDIUMTEXT NULL,
  contact_person VARCHAR(255) NULL,
  email VARCHAR(254) NULL,
  phone VARCHAR(30) NULL,
  us_office_rep VARCHAR(255) NULL,
  currency VARCHAR(80) NULL,
  payment_terms VARCHAR(80) NULL,
  credit_days DECIMAL(18,3) NULL,
  opening_balance_type VARCHAR(80) NULL,
  opening_balance DECIMAL(18,2) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE factories (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  code VARCHAR(255) NULL,
  name VARCHAR(255) NOT NULL,
  address TEXT NULL,
  contact_person VARCHAR(255) NULL,
  email VARCHAR(254) NULL,
  phone VARCHAR(30) NULL,
  capacity_per_month DECIMAL(18,3) NULL,
  machines DECIMAL(18,3) NULL,
  gauges VARCHAR(255) NULL,
  workers DECIMAL(18,3) NULL,
  lead_time_days DECIMAL(18,3) NULL,
  moq DECIMAL(18,3) NULL,
  specialty VARCHAR(255) NULL,
  compliance_status VARCHAR(80) NULL,
  certifications VARCHAR(255) NULL,
  rating VARCHAR(80) NULL,
  status VARCHAR(80) NULL,
  bank_details TEXT NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE inquiries (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  inquiry_no VARCHAR(255) NULL,
  date DATE NOT NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NOT NULL,
  brand VARCHAR(255) NULL,
  dept VARCHAR(80) NULL,
  season VARCHAR(80) NULL,
  year VARCHAR(80) NULL,
  assigned_to_id VARCHAR(40) NULL,
  style_ref VARCHAR(255) NULL,
  description TEXT NULL,
  target_price DECIMAL(18,2) NULL,
  target_qty DECIMAL(18,3) NULL,
  target_delivery DATE NULL,
  techpack_file JSON NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_inquiries_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_inquiries_assigned_to_id FOREIGN KEY (assigned_to_id) REFERENCES users(id)
);

CREATE TABLE negotiations (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  neg_no VARCHAR(255) NULL,
  date DATE NOT NULL,
  inquiry_id VARCHAR(40) NULL,
  order_id VARCHAR(40) NULL,
  buyer_id VARCHAR(40) NOT NULL,
  style_no VARCHAR(255) NULL,
  qty DECIMAL(18,3) NULL,
  our_price DECIMAL(18,2) NULL,
  buyer_counter DECIMAL(18,2) NULL,
  agreed_price DECIMAL(18,2) NULL,
  status VARCHAR(80) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_negotiations_inquiry_id FOREIGN KEY (inquiry_id) REFERENCES inquiries(id),
  CONSTRAINT fk_negotiations_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_negotiations_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE negotiations_rounds (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  negotiations_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  date DATE NULL,
  round DECIMAL(18,3) NULL,
  our_price DECIMAL(18,2) NULL,
  buyer_counter DECIMAL(18,2) NULL,
  gap DECIMAL(18,2) NULL,
  by VARCHAR(255) NULL,
  notes VARCHAR(255) NULL,
  CONSTRAINT fk_negotiations_rounds_parent FOREIGN KEY (negotiations_id) REFERENCES negotiations(id) ON DELETE CASCADE
);

CREATE TABLE orders (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  order_no VARCHAR(255) NULL,
  po_no VARCHAR(255) NOT NULL,
  order_title VARCHAR(255) NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NOT NULL,
  brand VARCHAR(255) NULL,
  dept VARCHAR(80) NULL,
  season VARCHAR(80) NULL,
  year VARCHAR(80) NULL,
  us_merchandiser_id VARCHAR(40) NULL,
  bd_merchandiser_id VARCHAR(40) NULL,
  factory_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NOT NULL,
  item_description VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  yarn_count VARCHAR(255) NULL,
  stitch VARCHAR(255) NULL,
  og_weight VARCHAR(255) NULL,
  gsm VARCHAR(255) NULL,
  fit VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  pantone VARCHAR(255) NULL,
  size_range VARCHAR(255) NULL,
  item_image MEDIUMTEXT NULL,
  currency VARCHAR(80) NULL,
  incoterm VARCHAR(80) NULL,
  payment_mode VARCHAR(80) NULL,
  payment_terms VARCHAR(80) NULL,
  bank_account_id VARCHAR(40) NULL,
  contract_date DATE NULL,
  expiry_date DATE NULL,
  negotiation_days DECIMAL(18,3) NULL,
  consignee VARCHAR(255) NULL,
  notify_party VARCHAR(255) NULL,
  port_loading VARCHAR(255) NULL,
  port_discharge VARCHAR(255) NULL,
  shipment_mode VARCHAR(80) NULL,
  shipment_date DATE NULL,
  factory_ex_date DATE NULL,
  in_hand_date DATE NULL,
  special_instruction TEXT NULL,
  remarks TEXT NULL,
  total_qty DECIMAL(18,3) NULL,
  total_value DECIMAL(18,2) NULL,
  avg_price DECIMAL(18,2) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_orders_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_orders_us_merchandiser_id FOREIGN KEY (us_merchandiser_id) REFERENCES users(id),
  CONSTRAINT fk_orders_bd_merchandiser_id FOREIGN KEY (bd_merchandiser_id) REFERENCES users(id),
  CONSTRAINT fk_orders_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id),
  CONSTRAINT fk_orders_bank_account_id FOREIGN KEY (bank_account_id) REFERENCES bank_accounts(id)
);

CREATE TABLE orders_lines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  orders_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  style VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  item VARCHAR(255) NULL,
  ship_date DATE NULL,
  qty DECIMAL(18,3) NULL,
  unit_price DECIMAL(18,2) NULL,
  total DECIMAL(18,2) NULL,
  CONSTRAINT fk_orders_lines_parent FOREIGN KEY (orders_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE orders_sizes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  orders_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  style VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  s_x_s DECIMAL(18,3) NULL,
  s_s DECIMAL(18,3) NULL,
  s_m DECIMAL(18,3) NULL,
  s_l DECIMAL(18,3) NULL,
  s_x_l DECIMAL(18,3) NULL,
  s_x_x_l DECIMAL(18,3) NULL,
  s1_x DECIMAL(18,3) NULL,
  s2_x DECIMAL(18,3) NULL,
  s3_x DECIMAL(18,3) NULL,
  row_total DECIMAL(18,3) NULL,
  CONSTRAINT fk_orders_sizes_parent FOREIGN KEY (orders_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE suppliers (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  code VARCHAR(255) NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(80) NULL,
  country VARCHAR(80) NULL,
  address TEXT NULL,
  logo MEDIUMTEXT NULL,
  contact_person VARCHAR(255) NULL,
  email VARCHAR(254) NULL,
  phone VARCHAR(30) NULL,
  payment_terms VARCHAR(80) NULL,
  opening_balance_type VARCHAR(80) NULL,
  opening_balance DECIMAL(18,2) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE units (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(80) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE yarns (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  code VARCHAR(255) NULL,
  name VARCHAR(255) NULL,
  composition VARCHAR(255) NOT NULL,
  recycled BOOLEAN NULL,
  yarn_count VARCHAR(255) NULL,
  ply VARCHAR(255) NULL,
  gauge_range VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  swatch MEDIUMTEXT NULL,
  supplier_id VARCHAR(40) NULL,
  buyer_ref VARCHAR(255) NULL,
  season VARCHAR(80) NULL,
  price_per_kg DECIMAL(18,2) NULL,
  moq DECIMAL(18,3) NULL,
  lead_time_days DECIMAL(18,3) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_yarns_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE accessories_orders (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  invoice_no VARCHAR(255) NULL,
  date DATE NULL,
  accessory_id VARCHAR(40) NOT NULL,
  supplier_id VARCHAR(40) NOT NULL,
  order_id VARCHAR(40) NULL,
  qty DECIMAL(18,3) NOT NULL,
  unit_price DECIMAL(18,2) NULL,
  ttl_amount DECIMAL(18,2) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_accessories_orders_accessory_id FOREIGN KEY (accessory_id) REFERENCES accessories(id),
  CONSTRAINT fk_accessories_orders_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
  CONSTRAINT fk_accessories_orders_order_id FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE block_patterns (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  bp_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  version VARCHAR(255) NULL,
  date DATE NULL,
  status VARCHAR(80) NULL,
  pattern_maker VARCHAR(255) NULL,
  cad_file VARCHAR(255) NULL,
  pattern_file JSON NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  season VARCHAR(80) NULL,
  fit VARCHAR(255) NULL,
  size_range VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  base_size VARCHAR(255) NULL,
  shrink_length DECIMAL(6,2) NULL,
  shrink_width DECIMAL(6,2) NULL,
  marker_width DECIMAL(18,3) NULL,
  marker_length DECIMAL(18,3) NULL,
  marker_efficiency DECIMAL(6,2) NULL,
  grading_note TEXT NULL,
  approved_by VARCHAR(255) NULL,
  approved_on DATE NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_block_patterns_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_block_patterns_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE block_patterns_pieces (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  block_patterns_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  piece VARCHAR(255) NULL,
  cut_qty DECIMAL(18,3) NULL,
  fabric VARCHAR(255) NULL,
  grain VARCHAR(80) NULL,
  length DECIMAL(18,3) NULL,
  width DECIMAL(18,3) NULL,
  notes VARCHAR(255) NULL,
  CONSTRAINT fk_block_patterns_pieces_parent FOREIGN KEY (block_patterns_id) REFERENCES block_patterns(id) ON DELETE CASCADE
);

CREATE TABLE boms (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  bom_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  version VARCHAR(255) NULL,
  date DATE NULL,
  status VARCHAR(80) NULL,
  basis VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  season VARCHAR(80) NULL,
  item_description VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  yarn_count VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  total_qty DECIMAL(18,3) NULL,
  factory_id VARCHAR(40) NULL,
  shipment_date DATE NULL,
  total_amount DECIMAL(18,2) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_boms_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_boms_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_boms_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE boms_lines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  boms_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  category VARCHAR(80) NULL,
  item VARCHAR(255) NULL,
  description VARCHAR(255) NULL,
  supplier_id VARCHAR(40) NULL,
  color VARCHAR(255) NULL,
  unit VARCHAR(255) NULL,
  cons_per_dz DECIMAL(18,3) NULL,
  wastage_pct DECIMAL(6,2) NULL,
  total_cons DECIMAL(18,3) NULL,
  req_qty DECIMAL(18,3) NULL,
  unit_price DECIMAL(18,2) NULL,
  amount DECIMAL(18,2) NULL,
  CONSTRAINT fk_boms_lines_parent FOREIGN KEY (boms_id) REFERENCES boms(id) ON DELETE CASCADE,
  CONSTRAINT fk_boms_lines_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE bookings (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  booking_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  booking_date DATE NULL,
  prepared_by VARCHAR(255) NULL,
  status VARCHAR(80) NULL,
  composition VARCHAR(255) NULL,
  process_loss DECIMAL(6,2) NULL,
  others_fabric VARCHAR(255) NULL,
  rib VARCHAR(255) NULL,
  collar VARCHAR(255) NULL,
  item_image MEDIUMTEXT NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  pantone VARCHAR(255) NULL,
  yarn_count VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_bookings_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_bookings_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE bookings_lines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  bookings_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  style VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  item VARCHAR(255) NULL,
  ship_date DATE NULL,
  qty DECIMAL(18,3) NULL,
  unit_price DECIMAL(18,2) NULL,
  total DECIMAL(18,2) NULL,
  description VARCHAR(255) NULL,
  pantone VARCHAR(255) NULL,
  body_fabrication VARCHAR(255) NULL,
  yarn_count VARCHAR(255) NULL,
  CONSTRAINT fk_bookings_lines_parent FOREIGN KEY (bookings_id) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE TABLE btb_lcs (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  lc_no VARCHAR(255) NULL,
  master_lc_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  contract_id VARCHAR(40) NULL,
  bank_id VARCHAR(40) NULL,
  supplier_id VARCHAR(40) NULL,
  item VARCHAR(255) NULL,
  currency VARCHAR(80) NULL,
  amount DECIMAL(18,2) NULL,
  open_date DATE NULL,
  expiry_date DATE NULL,
  last_ship_date DATE NULL,
  tenor_days DECIMAL(18,3) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_btb_lcs_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_btb_lcs_contract_id FOREIGN KEY (contract_id) REFERENCES sales_contracts(id),
  CONSTRAINT fk_btb_lcs_bank_id FOREIGN KEY (bank_id) REFERENCES bank_accounts(id),
  CONSTRAINT fk_btb_lcs_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE budgets (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  budget_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  pre_costing_date DATE NULL,
  post_costing_date DATE NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  payment_mode VARCHAR(80) NULL,
  shipment_date DATE NULL,
  total_qty DECIMAL(18,3) NULL,
  item_image MEDIUMTEXT NULL,
  finance_cost DECIMAL(18,2) NULL,
  deferred_interest DECIMAL(18,2) NULL,
  other_cost DECIMAL(18,2) NULL,
  factory_c_m DECIMAL(18,2) NULL,
  total_fabric_cost DECIMAL(18,2) NULL,
  total_accessories_cost DECIMAL(18,2) NULL,
  grand_total DECIMAL(18,2) NULL,
  total_expense DECIMAL(18,2) NULL,
  net_earning DECIMAL(18,2) NULL,
  lc_value DECIMAL(18,2) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_budgets_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_budgets_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE budgets_fabric (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  budgets_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  group VARCHAR(80) NULL,
  description VARCHAR(255) NULL,
  supplier_id VARCHAR(40) NULL,
  yarn_count VARCHAR(255) NULL,
  unit_price DECIMAL(18,2) NULL,
  consumption DECIMAL(18,3) NULL,
  wastage_pct DECIMAL(6,2) NULL,
  total_kg DECIMAL(18,3) NULL,
  total_cost DECIMAL(18,2) NULL,
  pre_cost_pct DECIMAL(18,3) NULL,
  CONSTRAINT fk_budgets_fabric_parent FOREIGN KEY (budgets_id) REFERENCES budgets(id) ON DELETE CASCADE,
  CONSTRAINT fk_budgets_fabric_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE budgets_accessories (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  budgets_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  description VARCHAR(255) NULL,
  supplier_id VARCHAR(40) NULL,
  unit_price DECIMAL(18,2) NULL,
  unit VARCHAR(255) NULL,
  cons_per_pc DECIMAL(18,3) NULL,
  wastage_pct DECIMAL(6,2) NULL,
  total_qty DECIMAL(18,3) NULL,
  total_cost DECIMAL(18,2) NULL,
  pre_cost_pct DECIMAL(18,3) NULL,
  CONSTRAINT fk_budgets_accessories_parent FOREIGN KEY (budgets_id) REFERENCES budgets(id) ON DELETE CASCADE,
  CONSTRAINT fk_budgets_accessories_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE commission_invoices (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  inv_no VARCHAR(255) NULL,
  date DATE NULL,
  order_id VARCHAR(40) NOT NULL,
  shipment_id VARCHAR(40) NULL,
  buyer_id VARCHAR(40) NULL,
  fob_value DECIMAL(18,2) NULL,
  commission_pct DECIMAL(6,2) NULL,
  amount DECIMAL(18,2) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_commission_invoices_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_commission_invoices_shipment_id FOREIGN KEY (shipment_id) REFERENCES shipments(id),
  CONSTRAINT fk_commission_invoices_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE compliance (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  approval_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  type VARCHAR(80) NOT NULL,
  status VARCHAR(80) NULL,
  sent_date DATE NULL,
  rcv_date DATE NULL,
  approved_on DATE NULL,
  comment TEXT NULL,
  file JSON NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_compliance_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_compliance_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE costings (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  cost_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  inquiry_id VARCHAR(40) NULL,
  version VARCHAR(255) NULL,
  date DATE NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  yarn_count VARCHAR(255) NULL,
  og_weight VARCHAR(255) NULL,
  currency VARCHAR(80) NULL,
  total_qty DECIMAL(18,3) NULL,
  payment_terms VARCHAR(80) NULL,
  subtotal_per_pc DECIMAL(18,2) NULL,
  commercial_pct DECIMAL(6,2) NULL,
  commission_pct DECIMAL(6,2) NULL,
  margin_pct DECIMAL(6,2) NULL,
  fob_per_pc DECIMAL(18,2) NULL,
  fob_per_dz DECIMAL(18,2) NULL,
  commission_per_pc DECIMAL(18,2) NULL,
  buyer_target_price DECIMAL(18,2) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_costings_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_costings_inquiry_id FOREIGN KEY (inquiry_id) REFERENCES inquiries(id),
  CONSTRAINT fk_costings_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE costings_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  costings_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  category VARCHAR(80) NULL,
  description VARCHAR(255) NULL,
  composition VARCHAR(255) NULL,
  qty DECIMAL(18,3) NULL,
  unit VARCHAR(255) NULL,
  price DECIMAL(18,2) NULL,
  basis VARCHAR(255) NULL,
  per_pc DECIMAL(18,2) NULL,
  remarks VARCHAR(255) NULL,
  CONSTRAINT fk_costings_items_parent FOREIGN KEY (costings_id) REFERENCES costings(id) ON DELETE CASCADE
);

CREATE TABLE debit_credit_notes (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  note_no VARCHAR(255) NULL,
  date DATE NULL,
  type VARCHAR(80) NOT NULL,
  order_id VARCHAR(40) NULL,
  buyer_id VARCHAR(40) NULL,
  supplier_id VARCHAR(40) NULL,
  reason VARCHAR(255) NULL,
  amount DECIMAL(18,2) NOT NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_debit_credit_notes_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_debit_credit_notes_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_debit_credit_notes_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE documents (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  doc_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NULL,
  category VARCHAR(80) NOT NULL,
  title VARCHAR(255) NOT NULL,
  date DATE NULL,
  file JSON NOT NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_documents_order_id FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE factory_quotations (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  rfq_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  factory_id VARCHAR(40) NOT NULL,
  request_date DATE NULL,
  received_date DATE NULL,
  valid_until DATE NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  total_qty DECIMAL(18,3) NULL,
  shipment_date DATE NULL,
  payment_terms VARCHAR(80) NULL,
  yarn_cost DECIMAL(18,2) NULL,
  cm_cost DECIMAL(18,2) NULL,
  other_cost DECIMAL(18,2) NULL,
  quoted_price DECIMAL(18,2) NOT NULL,
  lead_time_days DECIMAL(18,3) NULL,
  moq DECIMAL(18,3) NULL,
  offered_ship_date DATE NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_factory_quotations_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_factory_quotations_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id),
  CONSTRAINT fk_factory_quotations_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE inspections (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  insp_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  type VARCHAR(80) NOT NULL,
  date DATE NULL,
  inspector VARCHAR(255) NULL,
  aql_level VARCHAR(80) NULL,
  lot_size DECIMAL(18,3) NULL,
  sample_size DECIMAL(18,3) NULL,
  major_allowed DECIMAL(18,3) NULL,
  minor_allowed DECIMAL(18,3) NULL,
  total_defects DECIMAL(18,3) NULL,
  result VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  factory_id VARCHAR(40) NULL,
  total_qty DECIMAL(18,3) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_inspections_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_inspections_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_inspections_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE inspections_defects (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  inspections_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  defect VARCHAR(255) NULL,
  critical DECIMAL(18,3) NULL,
  major DECIMAL(18,3) NULL,
  minor DECIMAL(18,3) NULL,
  notes VARCHAR(255) NULL,
  CONSTRAINT fk_inspections_defects_parent FOREIGN KEY (inspections_id) REFERENCES inspections(id) ON DELETE CASCADE
);

CREATE TABLE lab_tests (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  report_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  test VARCHAR(80) NOT NULL,
  lab VARCHAR(255) NULL,
  date DATE NULL,
  result VARCHAR(80) NULL,
  file JSON NULL,
  remarks TEXT NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_lab_tests_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_lab_tests_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE measurements (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  ms_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  version VARCHAR(255) NULL,
  date DATE NULL,
  status VARCHAR(80) NULL,
  ref_no VARCHAR(255) NULL,
  td VARCHAR(255) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  yarn_count VARCHAR(255) NULL,
  stitch VARCHAR(255) NULL,
  og_weight VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  fit VARCHAR(255) NULL,
  size_m2 VARCHAR(255) NULL,
  size_m1 VARCHAR(255) NULL,
  size_base VARCHAR(255) NULL,
  size_p1 VARCHAR(255) NULL,
  size_p2 VARCHAR(255) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_measurements_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_measurements_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE measurements_poms (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  measurements_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  section VARCHAR(80) NULL,
  no DECIMAL(18,3) NULL,
  pom VARCHAR(255) NULL,
  tol DECIMAL(18,3) NULL,
  initial_spec VARCHAR(255) NULL,
  revised_spec VARCHAR(255) NULL,
  grade_down DECIMAL(18,3) NULL,
  grade_up DECIMAL(18,3) NULL,
  v_m2 DECIMAL(18,3) NULL,
  v_m1 DECIMAL(18,3) NULL,
  v_base DECIMAL(18,3) NULL,
  v_p1 DECIMAL(18,3) NULL,
  v_p2 DECIMAL(18,3) NULL,
  CONSTRAINT fk_measurements_poms_parent FOREIGN KEY (measurements_id) REFERENCES measurements(id) ON DELETE CASCADE
);

CREATE TABLE pp_meetings (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  ppm_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  date DATE NULL,
  venue VARCHAR(255) NULL,
  attendees VARCHAR(255) NULL,
  bulk_approved BOOLEAN NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  factory_id VARCHAR(40) NULL,
  total_qty DECIMAL(18,3) NULL,
  shipment_date DATE NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_pp_meetings_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_pp_meetings_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_pp_meetings_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE pp_meetings_points (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  pp_meetings_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  topic VARCHAR(255) NULL,
  decision VARCHAR(255) NULL,
  responsible VARCHAR(255) NULL,
  due_date DATE NULL,
  status VARCHAR(255) NULL,
  CONSTRAINT fk_pp_meetings_points_parent FOREIGN KEY (pp_meetings_id) REFERENCES pp_meetings(id) ON DELETE CASCADE
);

CREATE TABLE purchase_orders (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  po_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  supplier_id VARCHAR(40) NOT NULL,
  category VARCHAR(80) NULL,
  order_date DATE NULL,
  delivery_date DATE NULL,
  payment_terms VARCHAR(80) NULL,
  status VARCHAR(80) NULL,
  total_amount DECIMAL(18,2) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_purchase_orders_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_purchase_orders_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE purchase_orders_lines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  purchase_orders_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  item VARCHAR(255) NULL,
  description VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  unit VARCHAR(255) NULL,
  qty DECIMAL(18,3) NULL,
  unit_price DECIMAL(18,2) NULL,
  amount DECIMAL(18,2) NULL,
  CONSTRAINT fk_purchase_orders_lines_parent FOREIGN KEY (purchase_orders_id) REFERENCES purchase_orders(id) ON DELETE CASCADE
);

CREATE TABLE sales_contracts (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  contract_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  factory_id VARCHAR(40) NOT NULL,
  contract_date DATE NULL,
  signed_date DATE NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  shipment_date DATE NULL,
  currency VARCHAR(80) NULL,
  payment_terms VARCHAR(80) NULL,
  port_loading VARCHAR(255) NULL,
  port_discharge VARCHAR(255) NULL,
  contract_value DECIMAL(18,2) NULL,
  lc_type VARCHAR(255) NULL,
  penalty_clause TEXT NULL,
  terms TEXT NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_sales_contracts_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_sales_contracts_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id),
  CONSTRAINT fk_sales_contracts_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE sales_contracts_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  sales_contracts_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  style VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  qty DECIMAL(18,3) NULL,
  unit_price DECIMAL(18,2) NULL,
  total DECIMAL(18,2) NULL,
  CONSTRAINT fk_sales_contracts_items_parent FOREIGN KEY (sales_contracts_id) REFERENCES sales_contracts(id) ON DELETE CASCADE
);

CREATE TABLE samples (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  sample_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  stage VARCHAR(80) NOT NULL,
  status VARCHAR(80) NULL,
  qty DECIMAL(18,3) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  season VARCHAR(80) NULL,
  size_range VARCHAR(255) NULL,
  send_date DATE NULL,
  courier VARCHAR(255) NULL,
  awb_no VARCHAR(255) NULL,
  buyer_rcv_date DATE NULL,
  comment VARCHAR(80) NULL,
  buyer_feedback TEXT NULL,
  next_stage VARCHAR(80) NULL,
  next_due DATE NULL,
  attachment JSON NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_samples_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_samples_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE samples_sizes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  samples_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  style VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  item VARCHAR(255) NULL,
  qty DECIMAL(18,3) NULL,
  sample_type VARCHAR(255) NULL,
  s_x_s DECIMAL(18,3) NULL,
  s_s DECIMAL(18,3) NULL,
  s_m DECIMAL(18,3) NULL,
  s_l DECIMAL(18,3) NULL,
  s_x_l DECIMAL(18,3) NULL,
  s_x_x_l DECIMAL(18,3) NULL,
  s3_x_l DECIMAL(18,3) NULL,
  s4_x_l DECIMAL(18,3) NULL,
  s1_x DECIMAL(18,3) NULL,
  s2_x DECIMAL(18,3) NULL,
  s3_x DECIMAL(18,3) NULL,
  CONSTRAINT fk_samples_sizes_parent FOREIGN KEY (samples_id) REFERENCES samples(id) ON DELETE CASCADE
);

CREATE TABLE shipments (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  ship_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  invoice_no VARCHAR(255) NULL,
  invoice_date DATE NULL,
  status VARCHAR(80) NULL,
  docs_status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  consignee VARCHAR(255) NULL,
  notify_party VARCHAR(255) NULL,
  shipment_mode VARCHAR(80) NULL,
  incoterm VARCHAR(80) NULL,
  currency VARCHAR(80) NULL,
  payment_terms VARCHAR(80) NULL,
  port_loading VARCHAR(255) NULL,
  port_discharge VARCHAR(255) NULL,
  factory_id VARCHAR(40) NULL,
  total_qty DECIMAL(18,3) NULL,
  booking_no VARCHAR(255) NULL,
  forwarder VARCHAR(255) NULL,
  vessel_name VARCHAR(255) NULL,
  voyage_no VARCHAR(255) NULL,
  ex_factory_date DATE NULL,
  etd DATE NULL,
  eta DATE NULL,
  bl_no VARCHAR(255) NULL,
  container_no VARCHAR(255) NULL,
  seal_no VARCHAR(255) NULL,
  cartons DECIMAL(18,3) NULL,
  gross_weight DECIMAL(18,3) NULL,
  net_weight DECIMAL(18,3) NULL,
  cbm DECIMAL(18,3) NULL,
  shipped_qty DECIMAL(18,3) NULL,
  shipped_value DECIMAL(18,2) NULL,
  short_qty DECIMAL(18,3) NULL,
  excess_qty DECIMAL(18,3) NULL,
  cancel_qty DECIMAL(18,3) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_shipments_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_shipments_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_shipments_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE shipments_lines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  shipments_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  style VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  description VARCHAR(255) NULL,
  cartons DECIMAL(18,3) NULL,
  qty DECIMAL(18,3) NULL,
  unit_price DECIMAL(18,2) NULL,
  amount DECIMAL(18,2) NULL,
  CONSTRAINT fk_shipments_lines_parent FOREIGN KEY (shipments_id) REFERENCES shipments(id) ON DELETE CASCADE
);

CREATE TABLE styles (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  code VARCHAR(255) NULL,
  style_no VARCHAR(255) NOT NULL,
  description VARCHAR(255) NULL,
  buyer_id VARCHAR(40) NULL,
  brand VARCHAR(255) NULL,
  season VARCHAR(80) NULL,
  year VARCHAR(80) NULL,
  category VARCHAR(80) NULL,
  image MEDIUMTEXT NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  yarn_ends VARCHAR(255) NULL,
  stitch VARCHAR(255) NULL,
  og_weight VARCHAR(255) NULL,
  fit VARCHAR(255) NULL,
  colorways VARCHAR(255) NULL,
  size_range VARCHAR(255) NULL,
  base_size VARCHAR(255) NULL,
  status VARCHAR(80) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_styles_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE techpacks (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  tp_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  version VARCHAR(255) NULL,
  date DATE NULL,
  status VARCHAR(80) NULL,
  td VARCHAR(255) NULL,
  ref_no VARCHAR(255) NULL,
  buyer_id VARCHAR(40) NULL,
  brand VARCHAR(255) NULL,
  season VARCHAR(80) NULL,
  year VARCHAR(80) NULL,
  style_no VARCHAR(255) NULL,
  item_description VARCHAR(255) NULL,
  content VARCHAR(255) NULL,
  gauge VARCHAR(80) NULL,
  yarn_count VARCHAR(255) NULL,
  stitch VARCHAR(255) NULL,
  og_weight VARCHAR(255) NULL,
  fit VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  pantone VARCHAR(255) NULL,
  size_range VARCHAR(255) NULL,
  sketch_front MEDIUMTEXT NULL,
  sketch_back MEDIUMTEXT NULL,
  detail_image MEDIUMTEXT NULL,
  neckline VARCHAR(255) NULL,
  shoulder VARCHAR(255) NULL,
  armhole VARCHAR(255) NULL,
  body_construction VARCHAR(255) NULL,
  hem VARCHAR(255) NULL,
  cuff VARCHAR(255) NULL,
  rib_details VARCHAR(255) NULL,
  closure VARCHAR(255) NULL,
  seams VARCHAR(255) NULL,
  wash_finish VARCHAR(255) NULL,
  knit_down_notes TEXT NULL,
  fold_method VARCHAR(255) NULL,
  poly_bag VARCHAR(255) NULL,
  carton_spec VARCHAR(255) NULL,
  country_of_origin VARCHAR(255) NULL,
  care_instructions TEXT NULL,
  label_notes TEXT NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_techpacks_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_techpacks_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id)
);

CREATE TABLE techpacks_colorways (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  techpacks_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  color VARCHAR(255) NULL,
  pantone VARCHAR(255) NULL,
  yarn_composition VARCHAR(255) NULL,
  yarn_ref VARCHAR(255) NULL,
  stripe_repeat VARCHAR(255) NULL,
  qty_ratio DECIMAL(18,3) NULL,
  CONSTRAINT fk_techpacks_colorways_parent FOREIGN KEY (techpacks_id) REFERENCES techpacks(id) ON DELETE CASCADE
);

CREATE TABLE techpacks_construction (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  techpacks_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  area VARCHAR(255) NULL,
  detail VARCHAR(255) NULL,
  technique VARCHAR(255) NULL,
  tolerance VARCHAR(255) NULL,
  notes VARCHAR(255) NULL,
  CONSTRAINT fk_techpacks_construction_parent FOREIGN KEY (techpacks_id) REFERENCES techpacks(id) ON DELETE CASCADE
);

CREATE TABLE techpacks_trims (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  techpacks_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  type VARCHAR(80) NULL,
  description VARCHAR(255) NULL,
  supplier_id VARCHAR(40) NULL,
  color VARCHAR(255) NULL,
  placement VARCHAR(255) NULL,
  qty_per_pc DECIMAL(18,3) NULL,
  unit VARCHAR(255) NULL,
  CONSTRAINT fk_techpacks_trims_parent FOREIGN KEY (techpacks_id) REFERENCES techpacks(id) ON DELETE CASCADE,
  CONSTRAINT fk_techpacks_trims_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE techpacks_revisions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  techpacks_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  date DATE NULL,
  rev VARCHAR(255) NULL,
  change VARCHAR(255) NULL,
  by VARCHAR(255) NULL,
  CONSTRAINT fk_techpacks_revisions_parent FOREIGN KEY (techpacks_id) REFERENCES techpacks(id) ON DELETE CASCADE
);

CREATE TABLE tna (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  tna_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  notes TEXT NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  shipment_date DATE NULL,
  factory_ex_date DATE NULL,
  factory_id VARCHAR(40) NULL,
  progress DECIMAL(18,3) NULL,
  delayed DECIMAL(18,3) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_tna_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_tna_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_tna_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE tna_tasks (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  tna_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  task VARCHAR(255) NULL,
  owner VARCHAR(80) NULL,
  planned_date DATE NULL,
  actual_date DATE NULL,
  remarks VARCHAR(255) NULL,
  CONSTRAINT fk_tna_tasks_parent FOREIGN KEY (tna_id) REFERENCES tna(id) ON DELETE CASCADE
);

CREATE TABLE attendance (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  date DATE NOT NULL,
  employee_id VARCHAR(40) NOT NULL,
  in_time VARCHAR(255) NULL,
  out_time VARCHAR(255) NULL,
  ot_hours DECIMAL(18,3) NULL,
  status VARCHAR(80) NULL,
  remarks VARCHAR(255) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_attendance_employee_id FOREIGN KEY (employee_id) REFERENCES employees(id)
);

CREATE TABLE bank_accounts (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  account_holder VARCHAR(255) NOT NULL,
  bank_name VARCHAR(255) NOT NULL,
  account_number VARCHAR(255) NOT NULL,
  branch VARCHAR(255) NULL,
  routing VARCHAR(255) NULL,
  currency VARCHAR(80) NULL,
  opening_balance DECIMAL(18,2) NULL,
  status VARCHAR(80) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE bank_transactions (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  txn_no VARCHAR(255) NULL,
  type VARCHAR(80) NOT NULL,
  date DATE NOT NULL,
  bank_from_id VARCHAR(40) NULL,
  bank_to_id VARCHAR(40) NULL,
  amount DECIMAL(18,2) NOT NULL,
  note TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_bank_transactions_bank_from_id FOREIGN KEY (bank_from_id) REFERENCES bank_accounts(id),
  CONSTRAINT fk_bank_transactions_bank_to_id FOREIGN KEY (bank_to_id) REFERENCES bank_accounts(id)
);

CREATE TABLE cash_adjustments (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  txn_no VARCHAR(255) NULL,
  type VARCHAR(80) NOT NULL,
  amount DECIMAL(18,2) NOT NULL,
  note VARCHAR(255) NULL,
  date DATE NOT NULL,
  description TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE cheques (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  chq_no VARCHAR(255) NULL,
  cheque_number VARCHAR(255) NOT NULL,
  issue_date DATE NULL,
  direction VARCHAR(80) NOT NULL,
  party_name VARCHAR(255) NULL,
  bank_id VARCHAR(40) NULL,
  amount DECIMAL(18,2) NOT NULL,
  cheque_type VARCHAR(255) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_cheques_bank_id FOREIGN KEY (bank_id) REFERENCES bank_accounts(id)
);

CREATE TABLE credit_vouchers (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  bill_no VARCHAR(255) NULL,
  voucher_no VARCHAR(255) NULL,
  party_type VARCHAR(80) NOT NULL,
  party_id VARCHAR(40) NOT NULL,
  bill_date DATE NOT NULL,
  payment_type VARCHAR(80) NULL,
  payment_method VARCHAR(80) NOT NULL,
  bank_id VARCHAR(40) NULL,
  category_id VARCHAR(40) NULL,
  order_id VARCHAR(40) NULL,
  amount DECIMAL(18,2) NOT NULL,
  transaction_by VARCHAR(255) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_credit_vouchers_bank_id FOREIGN KEY (bank_id) REFERENCES bank_accounts(id),
  CONSTRAINT fk_credit_vouchers_category_id FOREIGN KEY (category_id) REFERENCES income_categories(id),
  CONSTRAINT fk_credit_vouchers_order_id FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE currencies (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(255) NOT NULL,
  symbol VARCHAR(255) NOT NULL,
  position VARCHAR(80) NULL,
  rate DECIMAL(18,3) NULL,
  is_default BOOLEAN NULL,
  status VARCHAR(80) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE daily_production (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  prod_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  date DATE NOT NULL,
  line VARCHAR(255) NULL,
  total_today DECIMAL(18,3) NULL,
  remarks TEXT NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  color_way VARCHAR(255) NULL,
  factory_id VARCHAR(40) NULL,
  total_qty DECIMAL(18,3) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_daily_production_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_daily_production_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_daily_production_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE daily_production_stages (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  daily_production_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  stage VARCHAR(80) NULL,
  daily DECIMAL(18,3) NULL,
  total DECIMAL(18,3) NULL,
  balance DECIMAL(18,3) NULL,
  received DECIMAL(18,3) NULL,
  remarks VARCHAR(255) NULL,
  CONSTRAINT fk_daily_production_stages_parent FOREIGN KEY (daily_production_id) REFERENCES daily_production(id) ON DELETE CASCADE
);

CREATE TABLE debit_vouchers (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  bill_no VARCHAR(255) NULL,
  voucher_no VARCHAR(255) NULL,
  party_type VARCHAR(80) NULL,
  party_id VARCHAR(40) NULL,
  bill_date DATE NOT NULL,
  expense_for VARCHAR(80) NOT NULL,
  category_id VARCHAR(40) NULL,
  payment_type VARCHAR(80) NULL,
  payment_method VARCHAR(80) NOT NULL,
  bank_id VARCHAR(40) NULL,
  order_id VARCHAR(40) NULL,
  amount DECIMAL(18,2) NOT NULL,
  particulars VARCHAR(255) NULL,
  transaction_by VARCHAR(255) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_debit_vouchers_category_id FOREIGN KEY (category_id) REFERENCES expense_categories(id),
  CONSTRAINT fk_debit_vouchers_bank_id FOREIGN KEY (bank_id) REFERENCES bank_accounts(id),
  CONSTRAINT fk_debit_vouchers_order_id FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE designations (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE employees (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  emp_code VARCHAR(255) NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(254) NULL,
  gender VARCHAR(80) NULL,
  birth_date DATE NULL,
  address TEXT NULL,
  photo MEDIUMTEXT NULL,
  emergency_contact VARCHAR(255) NULL,
  joining_date DATE NOT NULL,
  designation_id VARCHAR(40) NOT NULL,
  department VARCHAR(80) NULL,
  employment_type VARCHAR(80) NULL,
  status VARCHAR(80) NULL,
  bank_account_no VARCHAR(255) NULL,
  basic DECIMAL(18,2) NULL,
  house_rent DECIMAL(18,2) NULL,
  medical DECIMAL(18,2) NULL,
  conveyance DECIMAL(18,2) NULL,
  mobile DECIMAL(18,2) NULL,
  gross_salary DECIMAL(18,2) NULL,
  nid_number VARCHAR(255) NULL,
  nid_front JSON NULL,
  nid_back JSON NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_employees_designation_id FOREIGN KEY (designation_id) REFERENCES designations(id)
);

CREATE TABLE expense_categories (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(80) NULL,
  description TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE income_categories (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(80) NULL,
  description TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

CREATE TABLE leaves (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  leave_no VARCHAR(255) NULL,
  employee_id VARCHAR(40) NOT NULL,
  type VARCHAR(80) NOT NULL,
  from_date DATE NOT NULL,
  to_date DATE NOT NULL,
  days DECIMAL(18,3) NULL,
  status VARCHAR(80) NULL,
  approved_by VARCHAR(255) NULL,
  reason TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_leaves_employee_id FOREIGN KEY (employee_id) REFERENCES employees(id)
);

CREATE TABLE material_requisitions (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  req_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  date DATE NULL,
  requested_by VARCHAR(255) NULL,
  status VARCHAR(80) NULL,
  remarks TEXT NULL,
  style_no VARCHAR(255) NULL,
  factory_id VARCHAR(40) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_material_requisitions_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_material_requisitions_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE material_requisitions_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  material_requisitions_id VARCHAR(40) NOT NULL,
  line_no INT NOT NULL DEFAULT 0,
  type VARCHAR(80) NULL,
  item VARCHAR(255) NULL,
  color VARCHAR(255) NULL,
  unit VARCHAR(255) NULL,
  req_qty DECIMAL(18,3) NULL,
  issued_qty DECIMAL(18,3) NULL,
  balance DECIMAL(18,3) NULL,
  CONSTRAINT fk_material_requisitions_items_parent FOREIGN KEY (material_requisitions_id) REFERENCES material_requisitions(id) ON DELETE CASCADE
);

CREATE TABLE production_plans (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  plan_no VARCHAR(255) NULL,
  order_id VARCHAR(40) NOT NULL,
  line VARCHAR(255) NULL,
  machines DECIMAL(18,3) NULL,
  daily_target DECIMAL(18,3) NULL,
  start_date DATE NULL,
  end_date DATE NULL,
  status VARCHAR(80) NULL,
  buyer_id VARCHAR(40) NULL,
  style_no VARCHAR(255) NULL,
  factory_id VARCHAR(40) NULL,
  total_qty DECIMAL(18,3) NULL,
  factory_ex_date DATE NULL,
  yarn_inhouse_plan DATE NULL,
  knitting_start_plan DATE NULL,
  linking_start_plan DATE NULL,
  finishing_start_plan DATE NULL,
  final_inspection_plan DATE NULL,
  ex_factory_plan DATE NULL,
  yarn_inhouse_date DATE NULL,
  knitting_start DATE NULL,
  linking_start DATE NULL,
  finishing_start DATE NULL,
  final_inspection_date DATE NULL,
  ex_factory_date DATE NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_production_plans_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_production_plans_buyer_id FOREIGN KEY (buyer_id) REFERENCES buyers(id),
  CONSTRAINT fk_production_plans_factory_id FOREIGN KEY (factory_id) REFERENCES factories(id)
);

CREATE TABLE salaries (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  pay_no VARCHAR(255) NULL,
  employee_id VARCHAR(40) NOT NULL,
  month VARCHAR(80) NOT NULL,
  year VARCHAR(80) NOT NULL,
  pay_date DATE NULL,
  payment_method VARCHAR(80) NULL,
  status VARCHAR(80) NULL,
  basic DECIMAL(18,2) NULL,
  house_rent DECIMAL(18,2) NULL,
  medical DECIMAL(18,2) NULL,
  conveyance DECIMAL(18,2) NULL,
  mobile DECIMAL(18,2) NULL,
  overtime DECIMAL(18,2) NULL,
  bonus DECIMAL(18,2) NULL,
  gross_earn DECIMAL(18,2) NULL,
  tax_deduct DECIMAL(18,2) NULL,
  pf_deduct DECIMAL(18,2) NULL,
  advance_deduct DECIMAL(18,2) NULL,
  absent_deduct DECIMAL(18,2) NULL,
  total_deduct DECIMAL(18,2) NULL,
  net_salary DECIMAL(18,2) NULL,
  paid_amount DECIMAL(18,2) NULL,
  due_salary DECIMAL(18,2) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_salaries_employee_id FOREIGN KEY (employee_id) REFERENCES employees(id)
);

CREATE TABLE stock_ledger (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  txn_no VARCHAR(255) NULL,
  date DATE NOT NULL,
  item_type VARCHAR(80) NULL,
  item_name VARCHAR(255) NOT NULL,
  direction VARCHAR(80) NOT NULL,
  qty DECIMAL(18,3) NOT NULL,
  unit VARCHAR(255) NULL,
  order_id VARCHAR(40) NULL,
  supplier_id VARCHAR(40) NULL,
  ref VARCHAR(255) NULL,
  remarks TEXT NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120),
  CONSTRAINT fk_stock_ledger_order_id FOREIGN KEY (order_id) REFERENCES orders(id),
  CONSTRAINT fk_stock_ledger_supplier_id FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE users (
  id VARCHAR(40) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NULL,
  email VARCHAR(254) NOT NULL,
  role VARCHAR(80) NOT NULL,
  department VARCHAR(255) NULL,
  status VARCHAR(80) NULL,
  password VARCHAR(255) NULL,
  photo MEDIUMTEXT NULL,
  avatar_color VARCHAR(255) NULL,
  created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, created_by VARCHAR(40), created_by_name VARCHAR(120), updated_by VARCHAR(40), updated_by_name VARCHAR(120)
);

-- audit & system tables
CREATE TABLE notifications (id VARCHAR(40) PRIMARY KEY, type VARCHAR(20), title VARCHAR(255), message TEXT, roles JSON, user_id VARCHAR(40) NULL, link VARCHAR(255), entity VARCHAR(60), record_id VARCHAR(40), changes JSON, actor_id VARCHAR(40), created_at DATETIME);
CREATE TABLE notification_reads (notification_id VARCHAR(40), user_id VARCHAR(40), read_at DATETIME, PRIMARY KEY (notification_id, user_id));
CREATE TABLE activity_logs (id VARCHAR(40) PRIMARY KEY, at DATETIME, user_id VARCHAR(40), user_name VARCHAR(120), role VARCHAR(30), action VARCHAR(30), entity VARCHAR(60), record_id VARCHAR(40), record_label VARCHAR(255), changes JSON, note TEXT);
CREATE TABLE role_permissions (role VARCHAR(30), entity_key VARCHAR(60), can_view BOOLEAN, can_create BOOLEAN, can_edit BOOLEAN, can_delete BOOLEAN, can_print BOOLEAN, can_approve BOOLEAN, PRIMARY KEY (role, entity_key));
CREATE TABLE company (id VARCHAR(20) PRIMARY KEY, name VARCHAR(255), short_name VARCHAR(80), tagline VARCHAR(255), us_office TEXT, bd_office TEXT, phone VARCHAR(40), us_phone VARCHAR(40), email VARCHAR(254), website VARCHAR(255), bin VARCHAR(60), tin VARCHAR(60), letterhead_note TEXT, logo MEDIUMTEXT);
