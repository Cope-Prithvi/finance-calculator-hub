// EMI Calculator
export function calcEMI(principal, annualRate, tenureMonths) {
  const r = annualRate / 12 / 100;
  if (r === 0) return { emi: principal / tenureMonths, totalInterest: 0, totalPayment: principal };
  const emi = (principal * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
  const totalPayment = emi * tenureMonths;
  return { emi, totalInterest: totalPayment - principal, totalPayment };
}

// SIP Calculator
export function calcSIP(monthlyInvestment, annualReturn, years) {
  const r = annualReturn / 12 / 100;
  const n = years * 12;
  const futureValue = monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const invested = monthlyInvestment * n;
  return { invested, returns: futureValue - invested, total: futureValue };
}

// FD Calculator
export function calcFD(principal, annualRate, years, compoundFreq = 4) {
  const r = annualRate / 100;
  const n = compoundFreq;
  const maturity = principal * Math.pow(1 + r / n, n * years);
  return { maturity, interest: maturity - principal };
}

// RD Calculator
export function calcRD(monthlyDeposit, annualRate, months) {
  const r = annualRate / 400;
  let maturity = 0;
  for (let i = 1; i <= months; i++) {
    maturity += monthlyDeposit * Math.pow(1 + r, i);
  }
  const totalDeposits = monthlyDeposit * months;
  return { maturity, totalDeposits, interest: maturity - totalDeposits };
}

// Compound Interest
export function calcCI(principal, rate, time, frequency) {
  const r = rate / 100;
  const n = Number(frequency);
  const amount = principal * Math.pow(1 + r / n, n * time);
  return { amount, interest: amount - principal };
}

// CAGR
export function calcCAGR(initial, final, years) {
  const cagr = (Math.pow(final / initial, 1 / years) - 1) * 100;
  return { cagr };
}

// Margin
export function calcMargin(cost, selling) {
  const profit = selling - cost;
  const margin = (profit / selling) * 100;
  const markup = (profit / cost) * 100;
  return { profit, margin, markup };
}

// GST
export function calcGST(amount, rate, inclusive = false) {
  if (inclusive) {
    const gst = amount - amount * 100 / (100 + rate);
    return { gst, base: amount - gst, total: amount };
  }
  const gst = (amount * rate) / 100;
  return { gst, base: amount, total: amount + gst };
}

// Income Tax (India - New Regime FY 2024-25)
export function calcIncomeTax(grossIncome, deductions = 0) {
  const taxableIncome = Math.max(0, grossIncome - deductions);
  let tax = 0;
  // New regime slabs
  const slabs = [
    [300000, 0],
    [300000, 0.05],
    [300000, 0.10],
    [300000, 0.15],
    [300000, 0.20],
    [300000, 0.25],
    [Infinity, 0.30],
  ];
  let remaining = taxableIncome;
  const breakup = [];
  for (const [slab, rate] of slabs) {
    if (remaining <= 0) break;
    const taxable = Math.min(slab, remaining);
    const t = taxable * rate;
    if (t > 0) breakup.push({ slab: taxable, rate: rate * 100, tax: t });
    tax += t;
    remaining -= taxable;
  }
  const cess = tax * 0.04;
  return { taxableIncome, tax, cess, total: tax + cess, effectiveRate: ((tax + cess) / grossIncome) * 100, breakup };
}

// Format currency
export function formatCurrency(amount, currency = 'INR') {
  if (isNaN(amount)) return '—';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

export function formatNumber(n, decimals = 2) {
  if (isNaN(n)) return '—';
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: decimals }).format(n);
}

// Generate EMI amortization schedule
export function generateAmortization(principal, annualRate, tenureMonths) {
  const r = annualRate / 12 / 100;
  const { emi } = calcEMI(principal, annualRate, tenureMonths);
  let balance = principal;
  const schedule = [];
  for (let i = 1; i <= Math.min(tenureMonths, 360); i++) {
    const interest = balance * r;
    const principalPart = emi - interest;
    balance -= principalPart;
    schedule.push({ month: i, emi, principal: principalPart, interest, balance: Math.max(0, balance) });
  }
  return schedule;
}

// Generate SIP growth data
export function generateSIPGrowth(monthly, annualReturn, years) {
  const r = annualReturn / 12 / 100;
  const data = [];
  for (let y = 1; y <= years; y++) {
    const n = y * 12;
    const total = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = monthly * n;
    data.push({ year: `Yr ${y}`, invested, returns: total - invested, total });
  }
  return data;
}
