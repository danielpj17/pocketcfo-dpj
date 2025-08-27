// Consistent fake data for PocketCFO demo
import { addMonths, format } from "date-fns";

const startDate = new Date(2024, 0, 1);
const months = Array.from({ length: 12 }, (_, i) => addMonths(startDate, i));
const monthLabels = months.map((d) => format(d, "LLL yyyy"));

// Accounts
export const accounts = [
  { id: "chk-001", name: "Everyday Checking", type: "checking", institution: "First National", last4: "1234", balance: 3250.12 },
  { id: "sav-001", name: "High-Yield Savings", type: "savings", institution: "First National", last4: "9876", balance: 8200.5 },
  { id: "cc-001", name: "Rewards Credit", type: "credit", institution: "Metro Bank", last4: "4455", balance: -612.73, limit: 5000 },
  { id: "bro-001", name: "Brokerage", type: "investment", institution: "Apex Invest", last4: "0011", balance: 14500.0 },
];

// Monthly aggregates for statements and charts
export const monthlySummary = monthLabels.map((label, idx) => {
  const income = 5200 + (idx % 3) * 50; // salary + small variations
  const rent = 1800;
  const groceries = 450 + (idx % 2) * 20;
  const transportation = 220 + (idx % 4) * 10;
  const dining = 260 + (idx % 3) * 15;
  const utilities = 180 + (idx % 2) * 5;
  const subscriptions = 65;
  const insurance = 140;
  const investments = 400;
  const other = 120 + (idx % 5) * 8;
  const expenses = rent + groceries + transportation + dining + utilities + subscriptions + insurance + other + investments;
  const savings = income - expenses;
  return {
    label,
    income,
    expenses,
    savings,
    expenseBreakdown: {
      Rent: rent,
      Groceries: groceries,
      Transportation: transportation,
      Dining: dining,
      Utilities: utilities,
      Subscriptions: subscriptions,
      Insurance: insurance,
      Investments: investments,
      Other: other,
    },
  };
});

// Net worth over time (cumulative using savings plus market drift)
export const netWorthSeries = monthlySummary.reduce(
  (acc, m, idx) => {
    const marketDrift = idx === 0 ? 0 : acc.values[idx - 1] * 0.003; // ~0.3% monthly drift
    const value = (acc.values[idx - 1] || 12000) + m.savings + marketDrift;
    acc.labels.push(m.label);
    acc.values.push(Number(value.toFixed(2)));
    return acc;
  },
  { labels: [], values: [] }
);

// Financial statements (annualized from monthly)
export const incomeStatement = (() => {
  const totalIncome = monthlySummary.reduce((s, m) => s + m.income, 0);
  const totalsByCategory = monthlySummary.reduce(
    (acc, m) => {
      Object.entries(m.expenseBreakdown).forEach(([k, v]) => {
        acc[k] = (acc[k] || 0) + v;
      });
      return acc;
    },
    {}
  );
  const totalExpenses = Object.values(totalsByCategory).reduce((s, v) => s + v, 0);
  return {
    period: "FY 2024",
    revenue: [{ account: "Salary", amount: totalIncome }],
    expenses: Object.entries(totalsByCategory).map(([account, amount]) => ({ account, amount })),
    netIncome: totalIncome - totalExpenses,
  };
})();

export const balanceSheet = (() => {
  const assets = [
    { account: "Cash - Checking", amount: accounts.find((a) => a.id === "chk-001").balance },
    { account: "Cash - Savings", amount: accounts.find((a) => a.id === "sav-001").balance },
    { account: "Investments - Brokerage", amount: accounts.find((a) => a.id === "bro-001").balance },
    { account: "Property - Primary Residence", amount: 350000 },
    { account: "Vehicle - Car", amount: 18000 },
  ];
  const liabilities = [
    { account: "Credit Card Payable", amount: Math.abs(accounts.find((a) => a.id === "cc-001").balance) },
    { account: "Mortgage Payable", amount: 280000 },
    { account: "Auto Loan Payable", amount: 10000 },
  ];
  const totalAssets = assets.reduce((s, a) => s + a.amount, 0);
  const totalLiabilities = liabilities.reduce((s, l) => s + l.amount, 0);
  return {
    date: monthLabels[monthLabels.length - 1],
    assets,
    liabilities,
    equity: totalAssets - totalLiabilities,
  };
})();

export const cashFlow = (() => {
  const operatingIn = monthlySummary.reduce((s, m) => s + m.income, 0);
  const operatingOut = monthlySummary.reduce((s, m) => s + (m.expenses - m.expenseBreakdown.Investments), 0);
  const investingOut = monthlySummary.reduce((s, m) => s + m.expenseBreakdown.Investments, 0);
  const financingIn = 0;
  return {
    period: "FY 2024",
    operating: operatingIn - operatingOut,
    investing: -investingOut,
    financing: financingIn,
    netChange: (operatingIn - operatingOut) - investingOut + financingIn,
  };
})();

// Transactions per account (recent)
export const transactions = [
  { id: "t-001", accountId: "chk-001", date: "2024-12-28", description: "Rent - December", category: "Rent", amount: -1800 },
  { id: "t-002", accountId: "chk-001", date: "2024-12-26", description: "Payroll Deposit", category: "Salary", amount: 5200 },
  { id: "t-003", accountId: "chk-001", date: "2024-12-20", description: "Grocery Mart", category: "Groceries", amount: -128.34 },
  { id: "t-004", accountId: "cc-001", date: "2024-12-18", description: "Fuel Station", category: "Transportation", amount: -46.8 },
  { id: "t-005", accountId: "cc-001", date: "2024-12-17", description: "City Bistro", category: "Dining", amount: -38.5 },
  { id: "t-006", accountId: "sav-001", date: "2024-12-15", description: "Transfer to Savings", category: "Transfer", amount: 400 },
  { id: "t-007", accountId: "bro-001", date: "2024-12-10", description: "ETF Purchase", category: "Investments", amount: -400 },
  { id: "t-008", accountId: "chk-001", date: "2024-12-08", description: "Utilities - Electric", category: "Utilities", amount: -92.2 },
];

// Goals
export const goals = [
  { id: "g-001", title: "Save $5,000 for a car", targetAmount: 5000, currentAmount: 2000, deadline: "2025-06-30" },
  { id: "g-002", title: "Build 3-month emergency fund ($9,000)", targetAmount: 9000, currentAmount: 3800, deadline: "2025-12-31" },
  { id: "g-003", title: "Pay down credit card", targetAmount: 612.73, currentAmount: 250, deadline: "2025-03-31" },
];

// Notifications
export const notifications = [
  { id: "n-001", type: "bill", title: "Electric bill due in 3 days", date: "2025-01-03" },
  { id: "n-002", type: "income", title: "Payroll expected tomorrow", date: "2025-01-01" },
  { id: "n-003", type: "tip", title: "You’re on track to save $4,800 this year", date: "2024-12-29" },
];

export const user = {
  name: "Alex Carter",
  email: "alex.carter@example.com",
  avatar: "/images/profile.svg",
  tagline: "Treat your personal finances like a business",
};

export const labels = { months: monthLabels };


