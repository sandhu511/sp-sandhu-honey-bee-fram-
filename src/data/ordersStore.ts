export type OrderWeight = '500g' | '1kg' | 'Bulk';

export type OrderSource = 'whatsapp_button' | 'inquiry_form' | 'manual';

export type OrderStatus =
  | 'new'
  | 'confirmed'
  | 'dispatched'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'paid' | 'partial' | 'pending';

export type PaymentMethod = 'upi' | 'cash_on_delivery' | 'bank_transfer' | 'pending';

export interface HoneyOrder {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  cityOrAddress: string;
  productName: string;
  weight: OrderWeight;
  quantity: number;
  unitPriceInr: number;
  totalAmountInr: number;
  source: OrderSource;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  paidAmountInr: number;
  paymentReference: string;
  notes: string;
}

export type NewHoneyOrderInput = {
  customerName?: string;
  customerPhone?: string;
  cityOrAddress?: string;
  productName: string;
  weight: OrderWeight;
  quantity?: number;
  unitPriceInr: number;
  totalAmountInr?: number;
  source: OrderSource;
  orderStatus?: OrderStatus;
  paymentStatus?: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paidAmountInr?: number;
  paymentReference?: string;
  notes?: string;
};

const ORDERS_STORAGE_KEY = 'sp_sandhu_orders_v1';
const LEGACY_PASSCODE_STORAGE_KEY = 'sp_sandhu_owner_passcode_v1';
const PASSCODE_HASH_STORAGE_KEY = 'sp_sandhu_owner_passcode_hash_v1';
const OWNER_SESSION_KEY = 'sp_sandhu_owner_unlocked_v1';
const AUTH_ATTEMPTS_KEY = 'sp_sandhu_auth_attempts_v1';
const PASSCODE_SALT = 'sp-sandhu-honey-farm-v1:';
const DEFAULT_OWNER_PASSCODE_HASH =
  'fa3cfe5ce2a0d045babb28f13862d52444814c4df3768ee0e9b63b77cbd450a7';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30_000;
export const ORDERS_UPDATED_EVENT = 'sp-orders-updated';

/**
 * Pure TypeScript SHA-256 hex digest (works across HTTPS, localhost, and LAN).
 */
export function sha256Hex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const k = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + k[i] + w[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

function hashPasscode(code: string): string {
  return sha256Hex(`${PASSCODE_SALT}${code.trim()}`);
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function emitOrdersUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ORDERS_UPDATED_EVENT));
  }
}

export function loadOrders(): HoneyOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is HoneyOrder =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.productName === 'string' &&
        typeof item.totalAmountInr === 'number',
    );
  } catch {
    return [];
  }
}

export function saveOrders(orders: HoneyOrder[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    emitOrdersUpdated();
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function generateOrderId(existing: HoneyOrder[]): string {
  const maxNum = existing.reduce((max, item) => {
    const match = /^ORD-(\d+)$/.exec(item.id);
    if (!match) return max;
    const n = Number.parseInt(match[1], 10);
    return Number.isFinite(n) && n > max ? n : max;
  }, 1000);
  return `ORD-${maxNum + 1}`;
}

export function addOrder(input: NewHoneyOrderInput): HoneyOrder {
  const existing = loadOrders();
  const quantity = Math.max(1, input.quantity ?? 1);
  const unitPriceInr = Math.max(0, input.unitPriceInr);
  const totalAmountInr =
    input.totalAmountInr !== undefined
      ? Math.max(0, input.totalAmountInr)
      : unitPriceInr * quantity;
  const paymentStatus: PaymentStatus = input.paymentStatus ?? 'pending';
  const paidAmountInr =
    input.paidAmountInr !== undefined
      ? Math.max(0, Math.min(totalAmountInr || input.paidAmountInr, input.paidAmountInr))
      : paymentStatus === 'paid'
        ? totalAmountInr
        : 0;

  const newOrder: HoneyOrder = {
    id: generateOrderId(existing),
    createdAt: new Date().toISOString(),
    customerName: input.customerName?.trim() || 'Website Visitor',
    customerPhone: input.customerPhone?.trim() || '',
    cityOrAddress: input.cityOrAddress?.trim() || '',
    productName: input.productName,
    weight: input.weight,
    quantity,
    unitPriceInr,
    totalAmountInr,
    source: input.source,
    orderStatus: input.orderStatus ?? 'new',
    paymentStatus,
    paymentMethod: input.paymentMethod ?? 'pending',
    paidAmountInr,
    paymentReference: input.paymentReference?.trim() || '',
    notes: input.notes?.trim() || '',
  };

  const next = [newOrder, ...existing];
  saveOrders(next);
  return newOrder;
}

export function updateOrder(
  id: string,
  patch: Partial<Omit<HoneyOrder, 'id' | 'createdAt'>>,
): HoneyOrder[] {
  const existing = loadOrders();
  const next = existing.map((order) => {
    if (order.id !== id) return order;
    const merged: HoneyOrder = { ...order, ...patch };
    if (merged.paymentStatus === 'paid' && patch.paidAmountInr === undefined) {
      merged.paidAmountInr = merged.totalAmountInr;
    } else if (merged.paymentStatus === 'pending' && patch.paidAmountInr === undefined) {
      merged.paidAmountInr = 0;
    }
    return merged;
  });
  saveOrders(next);
  return next;
}

export function deleteOrder(id: string): HoneyOrder[] {
  const next = loadOrders().filter((order) => order.id !== id);
  saveOrders(next);
  return next;
}

export function seedSampleOrders(): HoneyOrder[] {
  const existing = loadOrders();
  if (existing.length > 0) return existing;

  const now = Date.now();
  const samples: HoneyOrder[] = [
    {
      id: 'ORD-1003',
      createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
      customerName: 'Gurpreet Singh',
      customerPhone: '+91 98140 11223',
      cityOrAddress: 'Sector 22, Chandigarh',
      productName: 'Raw Multifloral Honey (Wildflower)',
      weight: '1kg',
      quantity: 2,
      unitPriceInr: 600,
      totalAmountInr: 1200,
      source: 'whatsapp_button',
      orderStatus: 'confirmed',
      paymentStatus: 'paid',
      paymentMethod: 'upi',
      paidAmountInr: 1200,
      paymentReference: 'UPI/435219804412',
      notes: 'GPay payment verified; morning dispatch.',
    },
    {
      id: 'ORD-1002',
      createdAt: new Date(now - 18 * 60 * 60 * 1000).toISOString(),
      customerName: 'Manpreet Kaur',
      customerPhone: '+91 98761 44550',
      cityOrAddress: 'Model Town, Ludhiana',
      productName: 'Raw Multifloral Honey (Wildflower)',
      weight: '500g',
      quantity: 1,
      unitPriceInr: 400,
      totalAmountInr: 400,
      source: 'inquiry_form',
      orderStatus: 'dispatched',
      paymentStatus: 'pending',
      paymentMethod: 'cash_on_delivery',
      paidAmountInr: 0,
      paymentReference: 'COD on delivery',
      notes: 'Customer requested evening delivery.',
    },
    {
      id: 'ORD-1001',
      createdAt: new Date(now - 48 * 60 * 60 * 1000).toISOString(),
      customerName: 'Harjinder Singh Gill',
      customerPhone: '+91 94170 77889',
      cityOrAddress: 'Civil Lines, Jalandhar',
      productName: 'Raw Multifloral Honey (Wildflower)',
      weight: '1kg',
      quantity: 5,
      unitPriceInr: 600,
      totalAmountInr: 3000,
      source: 'manual',
      orderStatus: 'delivered',
      paymentStatus: 'partial',
      paymentMethod: 'bank_transfer',
      paidAmountInr: 1500,
      paymentReference: 'IMPS/88492011',
      notes: '₹1500 advance received, ₹1500 balance pending.',
    },
  ];
  saveOrders(samples);
  return samples;
}

function getStoredPasscodeHash(): string {
  if (typeof window === 'undefined') return DEFAULT_OWNER_PASSCODE_HASH;
  const savedHash = window.localStorage.getItem(PASSCODE_HASH_STORAGE_KEY);
  if (savedHash && /^[a-f0-9]{64}$/.test(savedHash)) {
    return savedHash;
  }
  // Migrate any legacy plaintext PIN if present, then remove plaintext key
  const legacy = window.localStorage.getItem(LEGACY_PASSCODE_STORAGE_KEY);
  if (legacy && legacy.trim().length >= 4) {
    const migratedHash = hashPasscode(legacy);
    window.localStorage.setItem(PASSCODE_HASH_STORAGE_KEY, migratedHash);
    window.localStorage.removeItem(LEGACY_PASSCODE_STORAGE_KEY);
    return migratedHash;
  }
  return DEFAULT_OWNER_PASSCODE_HASH;
}

export function setOwnerPasscode(newCode: string): void {
  if (typeof window === 'undefined') return;
  const clean = newCode.trim();
  if (clean.length >= 4) {
    window.localStorage.setItem(PASSCODE_HASH_STORAGE_KEY, hashPasscode(clean));
    window.localStorage.removeItem(LEGACY_PASSCODE_STORAGE_KEY);
  }
}

export function verifyOwnerPasscode(inputCode: string): boolean {
  const clean = inputCode.trim();
  if (!clean) return false;
  return constantTimeEqual(hashPasscode(clean), getStoredPasscodeHash());
}

interface AuthAttemptState {
  count: number;
  lockedUntil: number;
}

function readAuthAttemptState(): AuthAttemptState {
  if (typeof window === 'undefined') return { count: 0, lockedUntil: 0 };
  try {
    const raw = window.sessionStorage.getItem(AUTH_ATTEMPTS_KEY);
    if (!raw) return { count: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<AuthAttemptState>;
    return {
      count: typeof parsed.count === 'number' ? parsed.count : 0,
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0,
    };
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

export function getAuthLockRemainingSeconds(): number {
  const state = readAuthAttemptState();
  const remainingMs = state.lockedUntil - Date.now();
  return remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0;
}

export function recordFailedAuthAttempt(): number {
  if (typeof window === 'undefined') return 0;
  const current = readAuthAttemptState();
  const activeCount = current.lockedUntil > Date.now() ? current.count : current.count + 1;
  const nextLockedUntil =
    activeCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
  const nextState: AuthAttemptState = {
    count: nextLockedUntil > 0 ? 0 : activeCount,
    lockedUntil: nextLockedUntil,
  };
  window.sessionStorage.setItem(AUTH_ATTEMPTS_KEY, JSON.stringify(nextState));
  return nextLockedUntil > 0 ? Math.ceil(LOCKOUT_DURATION_MS / 1000) : 0;
}

export function resetAuthAttempts(): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.removeItem(AUTH_ATTEMPTS_KEY);
}

export function isOwnerSessionUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(OWNER_SESSION_KEY) === '1';
}

export function setOwnerSessionUnlocked(unlocked: boolean): void {
  if (typeof window === 'undefined') return;
  if (unlocked) {
    window.sessionStorage.setItem(OWNER_SESSION_KEY, '1');
  } else {
    window.sessionStorage.removeItem(OWNER_SESSION_KEY);
  }
}

export function exportOrdersToCsv(orders: HoneyOrder[]): void {
  if (typeof window === 'undefined' || orders.length === 0) return;

  const headers = [
    'Order ID',
    'Date',
    'Customer Name',
    'Phone',
    'City/Address',
    'Product',
    'Weight',
    'Quantity',
    'Total (INR)',
    'Paid (INR)',
    'Balance (INR)',
    'Payment Status',
    'Payment Method',
    'Payment Reference',
    'Order Status',
    'Source',
    'Notes',
  ];

  const escapeCsv = (val: string | number) => {
    let str = String(val ?? '');
    // Neutralize CSV formula injection in spreadsheet tools (Excel/Sheets)
    if (/^[=+\-@\t\r]/.test(str)) {
      str = `'${str}`;
    }
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = orders.map((o) => [
    o.id,
    new Date(o.createdAt).toLocaleString(),
    o.customerName,
    o.customerPhone,
    o.cityOrAddress,
    o.productName,
    o.weight,
    o.quantity,
    o.totalAmountInr,
    o.paidAmountInr,
    Math.max(0, o.totalAmountInr - o.paidAmountInr),
    o.paymentStatus,
    o.paymentMethod,
    o.paymentReference,
    o.orderStatus,
    o.source,
    o.notes,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `sp-sandhu-honey-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const DAILY_INQUIRY_STORAGE_KEY = 'sp_sandhu_daily_inquiries_v1';
export const MAX_DAILY_INQUIRIES = 2;

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface DailyInquiryRecord {
  date: string;
  count: number;
}

function readTodayInquiryRecord(): DailyInquiryRecord {
  const today = getTodayDateKey();
  if (typeof window === 'undefined') return { date: today, count: 0 };
  try {
    const raw = window.localStorage.getItem(DAILY_INQUIRY_STORAGE_KEY);
    if (!raw) return { date: today, count: 0 };
    const parsed = JSON.parse(raw) as Partial<DailyInquiryRecord>;
    if (parsed.date === today && typeof parsed.count === 'number' && parsed.count >= 0) {
      return { date: today, count: parsed.count };
    }
    return { date: today, count: 0 };
  } catch {
    return { date: today, count: 0 };
  }
}

export function getRemainingDailyInquiries(): number {
  const record = readTodayInquiryRecord();
  return Math.max(0, MAX_DAILY_INQUIRIES - record.count);
}

export function recordDailyInquirySubmission(): number {
  const today = getTodayDateKey();
  const current = readTodayInquiryRecord();
  const nextCount = current.count + 1;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        DAILY_INQUIRY_STORAGE_KEY,
        JSON.stringify({ date: today, count: nextCount }),
      );
    } catch {
      // Ignore storage errors cleanly
    }
  }
  return Math.max(0, MAX_DAILY_INQUIRIES - nextCount);
}
