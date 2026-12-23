// FILE: src/Pages/modules/lib/finance.js   pure functions: balances, party totals, monthly series (used by Accounts pages + dashboards)
import { num } from "../../../Components/constants/schema/helpers";

const sum = (rows, f) => rows.reduce((s, r) => s + num(f(r)), 0);
export const year = (d) => String(d || "").slice(0, 4);
export const month = (d) => Number(String(d || "").slice(5, 7));

export function bankBalances(d) {
  return (d.bankAccounts || []).map((b) => {
    const dep = sum(
      (d.bankTransactions || []).filter((t) => t.bankToId === b.id),
      (t) => t.amount,
    );
    const wd = sum(
      (d.bankTransactions || []).filter((t) => t.bankFromId === b.id),
      (t) => t.amount,
    );
    const cr = sum(
      (d.creditVouchers || []).filter(
        (v) => v.bankId === b.id && v.paymentMethod === "Bank",
      ),
      (v) => v.amount,
    );
    const dr = sum(
      (d.debitVouchers || []).filter(
        (v) => v.bankId === b.id && v.paymentMethod === "Bank",
      ),
      (v) => v.amount,
    );
    return {
      ...b,
      deposit: dep + cr,
      withdraw: wd + dr,
      balance: num(b.openingBalance) + dep + cr - wd - dr,
    };
  });
}
export function cashBalance(d, before = null) {
  const ok = (dt) => (before ? String(dt || "") < before : true);
  const adj = sum(
    (d.cashAdjustments || []).filter((a) => ok(a.date)),
    (a) => (a.type === "Cash Increase" ? a.amount : -num(a.amount)),
  );
  const cr = sum(
    (d.creditVouchers || []).filter(
      (v) => v.paymentMethod === "Cash" && ok(v.billDate),
    ),
    (v) => v.amount,
  );
  const dr = sum(
    (d.debitVouchers || []).filter(
      (v) => v.paymentMethod === "Cash" && ok(v.billDate),
    ),
    (v) => v.amount,
  );
  const c2b = sum(
    (d.bankTransactions || []).filter(
      (t) => t.type === "Cash to Bank" && ok(t.date),
    ),
    (t) => t.amount,
  );
  const b2c = sum(
    (d.bankTransactions || []).filter(
      (t) => t.type === "Bank to Cash" && ok(t.date),
    ),
    (t) => t.amount,
  );
  const dep = sum(
    (d.bankTransactions || []).filter(
      (t) => t.type === "Withdraw" && ok(t.date),
    ),
    (t) => t.amount,
  ); // withdrawn from bank = cash received
  return {
    credit: adj > 0 ? adj + cr : cr,
    balance: adj + cr - dr - c2b + b2c + dep,
    adj,
    cr,
    dr,
  };
}
export function partyTotals(d) {
  const ordersById = Object.fromEntries((d.orders || []).map((o) => [o.id, o]));
  const buyers = (d.buyers || []).map((b) => {
    const billed =
      sum(
        (d.shipments || []).filter(
          (s) => s.buyerId === b.id || ordersById[s.orderId]?.buyerId === b.id,
        ),
        (s) => s.shippedValue,
      ) +
      sum(
        (d.commissionInvoices || []).filter((c) => c.buyerId === b.id),
        (c) => c.amount,
      ) +
      (b.openingBalanceType === "Receivable" ? num(b.openingBalance) : 0);
    const cr = (d.creditVouchers || []).filter(
      (v) => v.partyType === "Buyer" && v.partyId === b.id,
    );
    const advance =
      sum(
        cr.filter((v) => v.paymentType === "Advance Payment"),
        (v) => v.amount,
      ) + (b.openingBalanceType === "Advance" ? num(b.openingBalance) : 0);
    const pay = sum(
      cr.filter((v) => v.paymentType !== "Advance Payment"),
      (v) => v.amount,
    );
    return {
      id: b.id,
      name: b.name,
      type: "Buyer",
      phone: b.phone,
      country: b.country,
      totalBill: billed,
      pay,
      advance,
      due: Math.max(0, billed - pay),
      balance: advance,
    };
  });
  const suppliers = (d.suppliers || []).map((s) => {
    const billed =
      sum(
        (d.purchaseOrders || []).filter(
          (p) => p.supplierId === s.id && p.status !== "Cancelled",
        ),
        (p) => p.totalAmount,
      ) +
      sum(
        (d.accessoriesOrders || []).filter((a) => a.supplierId === s.id),
        (a) => a.ttlAmount,
      ) +
      (s.openingBalanceType === "Payable" ? num(s.openingBalance) : 0);
    const dr = (d.debitVouchers || []).filter(
      (v) => v.partyType === "Supplier" && v.partyId === s.id,
    );
    const advance = sum(
      dr.filter((v) => v.paymentType === "Advance Payment"),
      (v) => v.amount,
    );
    const pay = sum(
      dr.filter((v) => v.paymentType !== "Advance Payment"),
      (v) => v.amount,
    );
    return {
      id: s.id,
      name: s.name,
      type: "Supplier",
      phone: s.phone,
      country: s.country,
      totalBill: billed,
      pay,
      advance,
      due: Math.max(0, billed - pay),
      balance: advance,
    };
  });
  return { buyers, suppliers };
}
export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
export function monthlySeries(rows, dateKey, valueFn, yr) {
  const out = Array(12).fill(0);
  rows.forEach((r) => {
    if (year(r[dateKey]) === String(yr))
      out[month(r[dateKey]) - 1] += num(valueFn(r));
  });
  return out;
}
export function profitMatrix(d, yr) {
  const shipQty = monthlySeries(
    d.shipments || [],
    "invoiceDate",
    (s) => s.shippedQty,
    yr,
  );
  const sale = monthlySeries(
    d.shipments || [],
    "invoiceDate",
    (s) => s.shippedValue,
    yr,
  );
  const comm = monthlySeries(
    d.commissionInvoices || [],
    "date",
    (c) => c.amount,
    yr,
  );
  const otherIncome = monthlySeries(
    d.creditVouchers || [],
    "billDate",
    (v) => v.amount,
    yr,
  );
  const expense = monthlySeries(
    d.debitVouchers || [],
    "billDate",
    (v) => v.amount,
    yr,
  );
  const salary = (() => {
    const o = Array(12).fill(0);
    (d.salaries || []).forEach((s) => {
      if (String(s.year) === String(yr)) {
        const i = [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ].indexOf(s.month);
        if (i >= 0) o[i] += num(s.paidAmount);
      }
    });
    return o;
  })();
  const revenue = otherIncome.map((v, i) => v + comm[i]);
  const totalExp = expense.map((v, i) => v + salary[i]);
  const net = revenue.map((v, i) => v - totalExp[i]);
  return {
    shipQty,
    sale,
    comm,
    otherIncome,
    expense,
    salary,
    revenue,
    totalExp,
    net,
  };
}
