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
const PASSCODE_STORAGE_KEY = 'sp_sandhu_owner_passcode_v1';
const OWNER_SESSION_KEY = 'sp_sandhu_owner_unlocked_v1';
export const DEFAULT_OWNER_PASSCODE = '6280';
export const ORDERS_UPDATED_EVENT = 'sp-orders-updated';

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
    return Array.isArray(parsed) ? (parsed as HoneyOrder[]) : [];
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

export function getOwnerPasscode(): string {
  if (typeof window === 'undefined') return DEFAULT_OWNER_PASSCODE;
  const saved = window.localStorage.getItem(PASSCODE_STORAGE_KEY);
  return saved && saved.trim().length >= 4 ? saved.trim() : DEFAULT_OWNER_PASSCODE;
}

export function setOwnerPasscode(newCode: string): void {
  if (typeof window === 'undefined') return;
  const clean = newCode.trim();
  if (clean.length >= 4) {
    window.localStorage.setItem(PASSCODE_STORAGE_KEY, clean);
  }
}

export function verifyOwnerPasscode(inputCode: string): boolean {
  return inputCode.trim() === getOwnerPasscode();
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
    const str = String(val ?? '');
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
