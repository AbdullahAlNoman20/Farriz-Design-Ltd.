// FILE: src/Components/constants/schema/entities.ops.js   Factory, Accounts, HR, Admin
import {
  T,
  A,
  N,
  M,
  P,
  D,
  S,
  R,
  I,
  F,
  B,
  E,
  PH,
  PW,
  C,
  CM,
  sec,
  gcol,
  grid,
  entity,
  num,
  round,
  sumRows,
} from "./helpers";
import { inh, orderLink } from "./orderFields";

/* ───────────────────────────── FACTORY ───────────────────────────── */
export const productionPlans = entity({
  key: "productionPlans",
  slug: "production-plans",
  module: "factory",
  label: "Production Plan",
  plural: "Production Plans & Milestones",
  icon: "FiCalendar",
  autoNo: { field: "planNo", prefix: "PLN-", pad: 5 },
  display: (r) => `${r.planNo} · ${r.styleNo || ""}`,
  statusField: "status",
  dateField: "startDate",
  searchFields: ["planNo", "styleNo", "line"],
  listColumns: [
    "planNo",
    "orderId",
    "styleNo",
    "factoryId",
    "line",
    "startDate",
    "endDate",
    "dailyTarget",
    "status",
  ],
  filters: ["factoryId", "status"],
  sections: [
    sec("Plan", [
      T("planNo", "Plan No.", { readOnly: true, placeholder: "Auto" }),
      orderLink(),
      T("line", "Line / Unit"),
      N("machines", "Machines Allocated"),
      N("dailyTarget", "Daily Target (pcs)"),
      D("startDate", "Start Date"),
      D("endDate", "End Date"),
      S("status", "Status", "planStatus", { default: "Planned" }),
    ]),
    sec(
      "Order info (auto-filled)",
      inh(["buyerId", "styleNo", "factoryId", "totalQty", "factoryExDate"], {
        totalQty: { label: "Order Qty" },
      }),
    ),
    sec("Milestones   planned", [
      D("yarnInhousePlan", "Bulk Yarn In-house (plan)"),
      D("knittingStartPlan", "Knitting Start (plan)"),
      D("linkingStartPlan", "Linking Start (plan)"),
      D("finishingStartPlan", "Finishing Start (plan)"),
      D("finalInspectionPlan", "Final Inspection (plan)"),
      D("exFactoryPlan", "Ex-factory (plan)"),
    ]),
    sec("Milestones   actual", [
      D("yarnInhouseDate", "Bulk Yarn Inhoused Date"),
      D("knittingStart", "Knitting Start"),
      D("linkingStart", "Linking Start"),
      D("finishingStart", "Finishing Start"),
      D("finalInspectionDate", "Final Inspection Date"),
      D("exFactoryDate", "Ex-factory Date"),
      A("remarks", "Remarks"),
    ]),
  ],
  print: {
    title: "PRODUCTION PLAN & MILESTONES",
    signatures: ["Production Manager", "Merchandiser", "Approved By"],
  },
});

export const dailyProduction = entity({
  key: "dailyProduction",
  slug: "daily-production",
  module: "factory",
  label: "Daily Production",
  plural: "Daily Production Report",
  icon: "FiActivity",
  autoNo: { field: "prodNo", prefix: "DPR-", pad: 5 },
  display: (r) => `${r.prodNo} · ${r.date || ""}`,
  dateField: "date",
  searchFields: ["prodNo", "styleNo", "line"],
  listColumns: [
    "prodNo",
    "date",
    "orderId",
    "styleNo",
    "line",
    "totalToday",
    "remarks",
  ],
  filters: ["factoryId"],
  sections: [
    sec("Report", [
      T("prodNo", "Report No.", { readOnly: true, placeholder: "Auto" }),
      orderLink(),
      D("date", "Production Date", { required: true }),
      T("line", "Line / Unit"),
      C("totalToday", "Total Output Today", (v) => sumRows(v.stages, "daily")),
      A("remarks", "Remarks"),
    ]),
    sec(
      "Order info (auto-filled)",
      inh(["buyerId", "styleNo", "colorWay", "factoryId", "totalQty"], {
        totalQty: { label: "Order Qty" },
      }),
    ),
  ],
  grids: [
    grid(
      "stages",
      "Stage-wise Production",
      [
        gcol.sel("stage", "Stage", "prodStages"),
        gcol.num("daily", "Today / Daily"),
        gcol.num("total", "Total (TTL)"),
        gcol.calc("balance", "Balance", (r, v) =>
          Math.max(0, num(v.totalQty) - num(r.total)),
        ),
        gcol.num("received", "Received (Print/Emb)"),
        gcol.text("remarks", "Remarks"),
      ],
      { totals: ["daily"] },
    ),
  ],
  print: {
    title: "DAILY PRODUCTION REPORT",
    signatures: ["Line Supervisor", "Production Manager"],
  },
});

export const materialRequisitions = entity({
  key: "materialRequisitions",
  slug: "material-requisitions",
  module: "factory",
  label: "Requisition",
  plural: "Material Requisitions",
  icon: "FiClipboard",
  autoNo: { field: "reqNo", prefix: "REQ-", pad: 5 },
  display: (r) => r.reqNo,
  statusField: "status",
  dateField: "date",
  searchFields: ["reqNo", "requestedBy"],
  listColumns: ["reqNo", "date", "orderId", "requestedBy", "status"],
  filters: ["status"],
  sections: [
    sec("Requisition", [
      T("reqNo", "Requisition No.", { readOnly: true, placeholder: "Auto" }),
      orderLink(),
      D("date", "Date"),
      T("requestedBy", "Requested By"),
      S("status", "Status", "poStatus", { default: "Ordered" }),
      A("remarks", "Remarks"),
    ]),
    sec("Order info (auto-filled)", inh(["styleNo", "factoryId"])),
  ],
  grids: [
    grid(
      "items",
      "Items",
      [
        gcol.sel("type", "Type", "bomCategories"),
        gcol.text("item", "Item"),
        gcol.text("color", "Colour"),
        gcol.text("unit", "Unit"),
        gcol.num("reqQty", "Required Qty"),
        gcol.num("issuedQty", "Issued Qty"),
        gcol.calc(
          "balance",
          "Balance",
          (r) => num(r.reqQty) - num(r.issuedQty),
        ),
      ],
      { totals: ["reqQty", "issuedQty"] },
    ),
  ],
  print: {
    title: "MATERIAL REQUISITION",
    signatures: ["Requested By", "Store Keeper", "Approved By"],
  },
});

export const stockLedger = entity({
  key: "stockLedger",
  slug: "stock-ledger",
  module: "factory",
  label: "Stock Entry",
  plural: "Stock Ledger (Inventory)",
  icon: "FiDatabase",
  autoNo: { field: "txnNo", prefix: "STK-", pad: 5 },
  display: (r) => r.txnNo,
  dateField: "date",
  searchFields: ["txnNo", "itemName"],
  listColumns: [
    "txnNo",
    "date",
    "itemType",
    "itemName",
    "direction",
    "qty",
    "unit",
    "orderId",
    "supplierId",
  ],
  filters: ["itemType", "direction"],
  sections: [
    sec("Stock movement", [
      T("txnNo", "Txn No.", { readOnly: true, placeholder: "Auto" }),
      D("date", "Date", { required: true }),
      S("itemType", "Item Type", "bomCategories"),
      T("itemName", "Item Name", { required: true, span: 2 }),
      S(
        "direction",
        "Direction",
        [
          { value: "In", label: "In (Receive)" },
          { value: "Out", label: "Out (Issue)" },
        ],
        { required: true },
      ),
      N("qty", "Qty", { required: true }),
      T("unit", "Unit"),
      orderLink({ required: false }),
      R("supplierId", "Supplier", "suppliers"),
      T("ref", "Challan / Ref No."),
      A("remarks", "Remarks"),
    ]),
  ],
  print: {
    title: "STOCK MOVEMENT VOUCHER",
    signatures: ["Store Keeper", "Received / Issued By"],
  },
});

/* ───────────────────────────── ACCOUNTS & BANK ───────────────────────────── */
export const bankAccounts = entity({
  key: "bankAccounts",
  slug: "bank-accounts",
  module: "accounts",
  label: "Bank Account",
  plural: "Bank Accounts",
  icon: "FiCreditCard",
  quick: true,
  display: (r) => `${r.bankName}   ${r.accountNumber}`,
  statusField: "status",
  searchFields: ["accountHolder", "bankName", "accountNumber"],
  listColumns: [
    "accountHolder",
    "bankName",
    "accountNumber",
    "branch",
    "routing",
    "openingBalance",
    "status",
  ],
  filters: ["status"],
  sections: [
    sec("Bank account", [
      T("accountHolder", "Account Holder Name", { required: true }),
      T("bankName", "Bank Name", { required: true }),
      T("accountNumber", "Account Number", { required: true }),
      T("branch", "Branch Name"),
      T("routing", "Routing / Swift Number"),
      S("currency", "Currency", "currencies", { default: "USD" }),
      M("openingBalance", "Opening Balance"),
      S("status", "Status", "activeStatus", { default: "Active" }),
    ]),
  ],
  print: {
    title: "BANK ACCOUNT RECORD",
    signatures: ["Prepared By", "Authorised Signatory"],
  },
});

export const bankTransactions = entity({
  key: "bankTransactions",
  slug: "bank-transactions",
  module: "accounts",
  label: "Bank Transaction",
  plural: "Deposit / Withdraw / Transfer",
  icon: "FiRepeat",
  autoNo: { field: "txnNo", prefix: "BTX-", pad: 5 },
  display: (r) => r.txnNo,
  dateField: "date",
  searchFields: ["txnNo", "note"],
  listColumns: [
    "txnNo",
    "date",
    "type",
    "bankFromId",
    "bankToId",
    "amount",
    "note",
  ],
  filters: ["type"],
  sections: [
    sec("Balance transfer", [
      T("txnNo", "Txn No.", { readOnly: true, placeholder: "Auto" }),
      S("type", "Transfer Type", "bankTxnTypes", {
        required: true,
        default: "Deposit",
      }),
      D("date", "Date", { required: true }),
      R("bankFromId", "Bank From", "bankAccounts", {
        showIf: (v) =>
          ["Withdraw", "Bank to Bank Transfer", "Bank to Cash"].includes(
            v.type,
          ),
      }),
      R("bankToId", "Bank To", "bankAccounts", {
        showIf: (v) =>
          ["Deposit", "Bank to Bank Transfer", "Cash to Bank"].includes(v.type),
      }),
      M("amount", "Amount", { required: true }),
      A("note", "Note"),
    ]),
  ],
  print: {
    title: "BANK TRANSACTION VOUCHER",
    signatures: ["Prepared By", "Accounts Manager", "Approved By"],
  },
});

export const cashAdjustments = entity({
  key: "cashAdjustments",
  slug: "cash-in-hand",
  module: "accounts",
  label: "Cash Adjustment",
  plural: "Cash in Hand (Adjustments)",
  icon: "FiDollarSign",
  autoNo: { field: "txnNo", prefix: "CSH-", pad: 5 },
  display: (r) => r.txnNo,
  dateField: "date",
  searchFields: ["txnNo", "note", "description"],
  listColumns: ["txnNo", "date", "type", "note", "amount", "description"],
  filters: ["type"],
  sections: [
    sec("Adjust cash", [
      T("txnNo", "Txn No.", { readOnly: true, placeholder: "Auto" }),
      S("type", "Type", "cashTypes", { required: true }),
      M("amount", "Amount", { required: true }),
      T("note", "Note", { placeholder: "Main cash / Petty cash" }),
      D("date", "Adjustment Date", { required: true }),
      A("description", "Description"),
    ]),
  ],
  print: {
    title: "CASH ADJUSTMENT VOUCHER",
    signatures: ["Prepared By", "Accounts Manager"],
  },
});

export const cheques = entity({
  key: "cheques",
  slug: "cheques",
  module: "accounts",
  label: "Cheque",
  plural: "Cheque Register",
  icon: "FiFileText",
  autoNo: { field: "chqNo", prefix: "CHQ-", pad: 5 },
  display: (r) => r.chequeNumber || r.chqNo,
  statusField: "status",
  dateField: "issueDate",
  searchFields: ["chqNo", "chequeNumber", "partyName"],
  listColumns: [
    "chequeNumber",
    "issueDate",
    "direction",
    "partyName",
    "bankId",
    "amount",
    "status",
  ],
  filters: ["direction", "status"],
  sections: [
    sec("Cheque", [
      T("chqNo", "Register No.", { readOnly: true, placeholder: "Auto" }),
      T("chequeNumber", "Cheque Number", { required: true }),
      D("issueDate", "Issue Date"),
      S("direction", "Income / Expense", "chequeDirection", { required: true }),
      T("partyName", "Party Name"),
      R("bankId", "Bank", "bankAccounts"),
      M("amount", "Amount", { required: true }),
      T("chequeType", "Type", { default: "Account Payee" }),
      S("status", "Status", "chequeStatus", { default: "Unused" }),
      A("remarks", "Remarks"),
    ]),
  ],
  print: {
    title: "CHEQUE REGISTER ENTRY",
    signatures: ["Prepared By", "Accounts Manager"],
  },
});

export const incomeCategories = entity({
  key: "incomeCategories",
  slug: "income-categories",
  module: "accounts",
  label: "Income Category",
  plural: "Income Categories",
  icon: "FiTrendingUp",
  quick: true,
  display: (r) => r.name,
  statusField: "status",
  listColumns: ["name", "description", "status"],
  searchFields: ["name"],
  sections: [
    sec("Category", [
      T("name", "Category Name", { required: true }),
      S("status", "Status", "activeStatus", { default: "Active" }),
      A("description", "Description"),
    ]),
  ],
});
export const expenseCategories = entity({
  key: "expenseCategories",
  slug: "expense-categories",
  module: "accounts",
  label: "Expense Category",
  plural: "Expense Categories",
  icon: "FiTrendingDown",
  quick: true,
  display: (r) => r.name,
  statusField: "status",
  listColumns: ["name", "description", "status"],
  searchFields: ["name"],
  sections: [
    sec("Category", [
      T("name", "Category Name", { required: true }),
      S("status", "Status", "activeStatus", { default: "Active" }),
      A("description", "Description"),
    ]),
  ],
});

const partyFields = [
  S("partyType", "Party Type", "partyTypes", {
    required: true,
    default: "Buyer",
  }),
  {
    key: "partyId",
    label: "Party",
    type: "ref",
    ref: "buyers",
    refDynamic: (v) => (v.partyType === "Supplier" ? "suppliers" : "buyers"),
    required: true,
    quick: true,
  },
];
export const creditVouchers = entity({
  key: "creditVouchers",
  slug: "credit-vouchers",
  module: "accounts",
  label: "Credit Voucher",
  plural: "Credit Vouchers (Money In)",
  icon: "FiArrowDownLeft",
  autoNo: { field: "billNo", prefix: "CV-", pad: 5 },
  display: (r) => r.billNo,
  dateField: "billDate",
  searchFields: ["billNo", "voucherNo", "remarks"],
  listColumns: [
    "billNo",
    "voucherNo",
    "transactionBy",
    "partyId",
    "billDate",
    "paymentType",
    "paymentMethod",
    "amount",
  ],
  filters: ["paymentType", "paymentMethod"],
  sections: [
    sec("Credit voucher", [
      T("billNo", "Bill No.", { readOnly: true, placeholder: "Auto" }),
      T("voucherNo", "Credit Voucher No."),
      ...partyFields,
      D("billDate", "Bill Date", { required: true }),
      S("paymentType", "Payment Type", "paymentTypes", {
        default: "Advance Payment",
      }),
      S("paymentMethod", "Payment Method", "paymentMethods", {
        required: true,
        default: "Bank",
      }),
      R("bankId", "Bank Account", "bankAccounts", {
        showIf: (v) => v.paymentMethod === "Bank",
      }),
      R("categoryId", "Income Category", "incomeCategories", { quick: true }),
      R("orderId", "Order (optional)", "orders"),
      M("amount", "Credit Amount", { required: true }),
      T("transactionBy", "Transaction By"),
      A("remarks", "Remarks"),
    ]),
  ],
  print: {
    title: "CREDIT VOUCHER (MONEY RECEIPT)",
    signatures: ["Received By", "Accounts Manager", "Authorised Signatory"],
    voucher: true,
  },
});
export const debitVouchers = entity({
  key: "debitVouchers",
  slug: "debit-vouchers",
  module: "accounts",
  label: "Debit Voucher",
  plural: "Debit Vouchers (Money Out)",
  icon: "FiArrowUpRight",
  autoNo: { field: "billNo", prefix: "DV-", pad: 5 },
  display: (r) => r.billNo,
  dateField: "billDate",
  searchFields: ["billNo", "voucherNo", "particulars", "remarks"],
  listColumns: [
    "billNo",
    "voucherNo",
    "transactionBy",
    "partyId",
    "expenseFor",
    "billDate",
    "paymentType",
    "paymentMethod",
    "amount",
  ],
  filters: ["expenseFor", "paymentMethod"],
  sections: [
    sec("Debit voucher", [
      T("billNo", "Bill No.", { readOnly: true, placeholder: "Auto" }),
      T("voucherNo", "Debit Voucher No."),
      ...partyFields.map((f) => ({ ...f, required: false })),
      D("billDate", "Bill Date", { required: true }),
      S("expenseFor", "Payment Purpose", "debitPurposes", { required: true }),
      R("categoryId", "Expense Category", "expenseCategories", { quick: true }),
      S("paymentType", "Payment Type", "paymentTypes", { default: "Due Bill" }),
      S("paymentMethod", "Payment Method", "paymentMethods", {
        required: true,
        default: "Cash",
      }),
      R("bankId", "Bank Account", "bankAccounts", {
        showIf: (v) => v.paymentMethod === "Bank",
      }),
      R("orderId", "Order (optional)", "orders"),
      M("amount", "Debit Amount", { required: true }),
      T("particulars", "Particulars"),
      T("transactionBy", "Transaction By"),
      A("remarks", "Remarks"),
    ]),
  ],
  print: {
    title: "DEBIT VOUCHER (PAYMENT)",
    signatures: [
      "Prepared By",
      "Accounts Manager",
      "Authorised Signatory",
      "Received By",
    ],
    voucher: true,
  },
});

/* ───────────────────────────── HR & PAYROLL ───────────────────────────── */
export const designations = entity({
  key: "designations",
  slug: "designations",
  module: "hr",
  label: "Designation",
  plural: "Designations",
  icon: "FiAward",
  quick: true,
  display: (r) => r.name,
  listColumns: ["name", "description"],
  searchFields: ["name"],
  sections: [
    sec("Designation", [
      T("name", "Designation Name", { required: true }),
      A("description", "Description"),
    ]),
  ],
});

export const employees = entity({
  key: "employees",
  slug: "employees",
  module: "hr",
  label: "Employee",
  plural: "Employees",
  icon: "FiUser",
  autoNo: { field: "empCode", prefix: "EMP-", pad: 4 },
  display: (r) => `${r.name} (${r.empCode})`,
  statusField: "status",
  dateField: "joiningDate",
  searchFields: ["empCode", "name", "phone", "email"],
  listColumns: [
    "photo",
    "empCode",
    "joiningDate",
    "name",
    "phone",
    "designationId",
    "department",
    "grossSalary",
    "status",
  ],
  filters: ["department", "designationId", "status"],
  sections: [
    sec("Personal", [
      T("empCode", "Employee ID", { readOnly: true, placeholder: "Auto" }),
      T("name", "Full Name", { required: true, span: 2 }),
      PH("phone", "Phone Number", { required: true }),
      E("email", "Email"),
      S("gender", "Gender", "genders"),
      D("birthDate", "Birth Date"),
      A("address", "Address", { span: 3 }),
      I("photo", "Photo"),
      T("emergencyContact", "Emergency Contact"),
    ]),
    sec("Employment", [
      D("joiningDate", "Joining Date", { required: true }),
      R("designationId", "Designation", "designations", {
        required: true,
        quick: true,
      }),
      S("department", "Department", "hrDepartments"),
      S("employmentType", "Employment Type", "employmentTypes"),
      S("status", "Status", "employeeStatus", { default: "Active" }),
      T("bankAccountNo", "Bank / Mobile Account"),
    ]),
    sec("Salary structure", [
      M("basic", "Basic Salary"),
      M("houseRent", "House Rent"),
      M("medical", "Medical"),
      M("conveyance", "Conveyance"),
      M("mobile", "Mobile Allowance"),
      CM("grossSalary", "Gross Salary", (v) =>
        round(
          num(v.basic) +
            num(v.houseRent) +
            num(v.medical) +
            num(v.conveyance) +
            num(v.mobile),
        ),
      ),
    ]),
    sec("Identity documents", [
      T("nidNumber", "NID / Passport No."),
      F("nidFront", "NID / Passport (front)"),
      F("nidBack", "NID / Passport back (optional)"),
    ]),
  ],
  print: { title: "EMPLOYEE PROFILE", signatures: ["HR Manager", "Employee"] },
});

export const attendance = entity({
  key: "attendance",
  slug: "attendance",
  module: "hr",
  label: "Attendance",
  plural: "Attendance",
  icon: "FiClock",
  display: (r) => r.date,
  statusField: "status",
  dateField: "date",
  searchFields: [],
  listColumns: [
    "date",
    "employeeId",
    "inTime",
    "outTime",
    "otHours",
    "status",
    "remarks",
  ],
  filters: ["employeeId", "status"],
  sections: [
    sec("Attendance", [
      D("date", "Date", { required: true }),
      R("employeeId", "Employee", "employees", { required: true }),
      T("inTime", "In Time", { placeholder: "09:00" }),
      T("outTime", "Out Time", { placeholder: "18:00" }),
      N("otHours", "OT Hours"),
      S("status", "Status", "attendanceStatus", { default: "Present" }),
      T("remarks", "Remarks"),
    ]),
  ],
  print: { title: "ATTENDANCE RECORD", signatures: ["HR Manager"] },
});

export const leaves = entity({
  key: "leaves",
  slug: "leave-requests",
  module: "hr",
  label: "Leave",
  plural: "Leave Requests",
  icon: "FiSun",
  autoNo: { field: "leaveNo", prefix: "LV-", pad: 4 },
  display: (r) => r.leaveNo,
  statusField: "status",
  dateField: "fromDate",
  searchFields: ["leaveNo", "reason"],
  listColumns: [
    "leaveNo",
    "employeeId",
    "type",
    "fromDate",
    "toDate",
    "days",
    "status",
  ],
  filters: ["employeeId", "type", "status"],
  sections: [
    sec("Leave", [
      T("leaveNo", "Leave No.", { readOnly: true, placeholder: "Auto" }),
      R("employeeId", "Employee", "employees", { required: true }),
      S("type", "Leave Type", "leaveTypes", { required: true }),
      D("fromDate", "From", { required: true }),
      D("toDate", "To", { required: true }),
      C("days", "Days", (v) =>
        v.fromDate && v.toDate
          ? Math.max(
              1,
              Math.round(
                (new Date(v.toDate) - new Date(v.fromDate)) / 86400000,
              ) + 1,
            )
          : 0,
      ),
      S("status", "Status", "leaveStatus", { default: "Pending" }),
      T("approvedBy", "Approved By"),
      A("reason", "Reason"),
    ]),
  ],
  print: {
    title: "LEAVE APPLICATION",
    signatures: ["Employee", "Supervisor", "HR Manager"],
  },
});

const earn = (v) =>
  num(v.basic) +
  num(v.houseRent) +
  num(v.medical) +
  num(v.conveyance) +
  num(v.mobile) +
  num(v.overtime) +
  num(v.bonus);
const ded = (v) =>
  num(v.taxDeduct) +
  num(v.pfDeduct) +
  num(v.advanceDeduct) +
  num(v.absentDeduct);
export const salaries = entity({
  key: "salaries",
  slug: "salary-sheet",
  module: "hr",
  label: "Salary",
  plural: "Payroll / Salary Sheet",
  icon: "FiCreditCard",
  autoNo: { field: "payNo", prefix: "PAY-", pad: 5 },
  display: (r) => r.payNo,
  statusField: "status",
  dateField: "payDate",
  searchFields: ["payNo"],
  listColumns: [
    "payNo",
    "employeeId",
    "month",
    "year",
    "grossEarn",
    "totalDeduct",
    "netSalary",
    "paidAmount",
    "dueSalary",
    "status",
  ],
  filters: ["employeeId", "month", "year", "status"],
  sections: [
    sec("Pay period", [
      T("payNo", "Payslip No.", { readOnly: true, placeholder: "Auto" }),
      R("employeeId", "Employee", "employees", { required: true }),
      S("month", "Salary Month", "months", { required: true }),
      S("year", "Salary Year", "years", { required: true, default: "2026" }),
      D("payDate", "Pay Date"),
      S("paymentMethod", "Payment Method", "paymentMethods"),
      S("status", "Status", "salaryStatus", { default: "Due" }),
    ]),
    sec("Earnings", [
      M("basic", "Basic"),
      M("houseRent", "House Rent"),
      M("medical", "Medical"),
      M("conveyance", "Conveyance"),
      M("mobile", "Mobile"),
      M("overtime", "Overtime"),
      M("bonus", "Bonus / Festival"),
      CM("grossEarn", "Gross Earnings", (v) => round(earn(v))),
    ]),
    sec("Deductions", [
      M("taxDeduct", "Income Tax (AIT)"),
      M("pfDeduct", "Provident Fund"),
      M("advanceDeduct", "Advance Recovery"),
      M("absentDeduct", "Absent Deduction"),
      CM("totalDeduct", "Total Deductions", (v) => round(ded(v))),
    ]),
    sec("Net pay", [
      CM("netSalary", "Net Salary", (v) => round(earn(v) - ded(v))),
      M("paidAmount", "Paid Amount"),
      CM("dueSalary", "Due Salary", (v) =>
        round(earn(v) - ded(v) - num(v.paidAmount)),
      ),
      A("notes", "Notes"),
    ]),
  ],
  printVariants: [{ key: "payslip", label: "Payslip" }],
  print: {
    title: "SALARY SHEET / PAYSLIP",
    signatures: ["Prepared By (HR)", "Accounts", "Employee Signature"],
  },
});

/* ───────────────────────────── ADMIN ───────────────────────────── */
export const users = entity({
  key: "users",
  slug: "users",
  module: "admin",
  label: "User",
  plural: "System Users",
  icon: "FiUserCheck",
  display: (r) => r.name,
  statusField: "status",
  searchFields: ["name", "email", "phone", "department"],
  listColumns: [
    "photo",
    "name",
    "phone",
    "email",
    "role",
    "department",
    "status",
  ],
  filters: ["role", "status"],
  sections: [
    sec("User account", [
      T("name", "Full Name", { required: true }),
      PH("phone", "Phone"),
      E("email", "User Name (Email)", { required: true }),
      S("role", "Role", "userRoles", { required: true }),
      T("department", "Department"),
      S("status", "Status", "activeStatus", { default: "Active" }),
      PW("password", "Password", { placeholder: "Demo build: not enforced" }),
      I("photo", "Upload Image"),
      T("avatarColor", "Avatar Colour (hex)", { placeholder: "#0f8a3c" }),
    ]),
  ],
  print: { title: "USER ACCOUNT RECORD", signatures: ["Admin"] },
});

export const currencies = entity({
  key: "currencies",
  slug: "currencies",
  module: "admin",
  label: "Currency",
  plural: "Currencies",
  icon: "FiDollarSign",
  display: (r) => r.code,
  statusField: "status",
  searchFields: ["name", "code"],
  listColumns: [
    "name",
    "code",
    "symbol",
    "position",
    "rate",
    "isDefault",
    "status",
  ],
  filters: ["status"],
  sections: [
    sec("Currency", [
      T("name", "Name", { required: true }),
      T("code", "Code", { required: true }),
      T("symbol", "Symbol", { required: true }),
      S("position", "Position", "currencyPosition"),
      N("rate", "Rate (vs USD)", { default: 1 }),
      B("isDefault", "Default currency"),
      S("status", "Status", "activeStatus", { default: "Active" }),
    ]),
  ],
});
