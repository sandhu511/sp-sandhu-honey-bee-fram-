import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CreditCard,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Globe,
  IndianRupee,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ADMIN_TRANSLATIONS } from '../data/adminTranslations';
import {
  HoneyOrder,
  ORDERS_UPDATED_EVENT,
  OrderStatus,
  OrderWeight,
  PaymentMethod,
  PaymentStatus,
  addOrder,
  deleteOrder,
  exportOrdersToCsv,
  getAuthLockRemainingSeconds,
  isOwnerSessionUnlocked,
  loadOrders,
  recordFailedAuthAttempt,
  resetAuthAttempts,
  seedSampleOrders,
  setOwnerPasscode,
  setOwnerSessionUnlocked,
  updateOrder,
  verifyOwnerPasscode,
} from '../data/ordersStore';
import { HexBeeMark } from './RevealSection';

interface OwnerAdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const WEIGHT_DEFAULT_PRICES: Record<OrderWeight, number> = {
  '500g': 400,
  '1kg': 600,
  Bulk: 3000,
};

const PAYMENT_BADGE_CLASSES: Record<PaymentStatus, string> = {
  paid: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  partial: 'bg-amber-100 text-amber-900 border-amber-200',
  pending: 'bg-rose-100 text-rose-900 border-rose-200',
};

const ORDER_STATUS_CLASSES: Record<OrderStatus, string> = {
  new: 'bg-sky-100 text-sky-900 border-sky-200',
  confirmed: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  dispatched: 'bg-amber-100 text-amber-900 border-amber-200',
  delivered: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  cancelled: 'bg-stone-200 text-stone-700 border-stone-300',
};

interface OrderFormState {
  customerName: string;
  customerPhone: string;
  cityOrAddress: string;
  productName: string;
  weight: OrderWeight;
  quantity: number;
  unitPriceInr: number;
  totalAmountInr: number;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  paidAmountInr: number;
  paymentReference: string;
  notes: string;
}

function buildInitialForm(editing?: HoneyOrder | null): OrderFormState {
  if (editing) {
    return {
      customerName: editing.customerName,
      customerPhone: editing.customerPhone,
      cityOrAddress: editing.cityOrAddress,
      productName: editing.productName,
      weight: editing.weight,
      quantity: editing.quantity,
      unitPriceInr: editing.unitPriceInr,
      totalAmountInr: editing.totalAmountInr,
      orderStatus: editing.orderStatus,
      paymentStatus: editing.paymentStatus,
      paymentMethod: editing.paymentMethod,
      paidAmountInr: editing.paidAmountInr,
      paymentReference: editing.paymentReference,
      notes: editing.notes,
    };
  }
  return {
    customerName: '',
    customerPhone: '',
    cityOrAddress: '',
    productName: 'Raw Multifloral Honey (Wildflower)',
    weight: '500g',
    quantity: 1,
    unitPriceInr: 400,
    totalAmountInr: 400,
    orderStatus: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'upi',
    paidAmountInr: 400,
    paymentReference: '',
    notes: '',
  };
}

export const OwnerAdminPanel: React.FC<OwnerAdminPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const { language, setLanguage } = useLanguage();
  const at = ADMIN_TRANSLATIONS[language];

  const [unlocked, setUnlocked] = useState<boolean>(() => isOwnerSessionUnlocked());
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [lockSeconds, setLockSeconds] = useState<number>(() =>
    getAuthLockRemainingSeconds(),
  );

  const [orders, setOrders] = useState<HoneyOrder[]>(() => loadOrders());
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentFilter, setPaymentFilter] = useState<'all' | PaymentStatus>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<HoneyOrder | null>(null);
  const [orderForm, setOrderForm] = useState<OrderFormState>(() =>
    buildInitialForm(null),
  );

  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [pinMessage, setPinMessage] = useState('');
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    const syncOrders = () => setOrders(loadOrders());
    syncOrders();
    window.addEventListener(ORDERS_UPDATED_EVENT, syncOrders);
    window.addEventListener('storage', syncOrders);
    return () => {
      window.removeEventListener(ORDERS_UPDATED_EVENT, syncOrders);
      window.removeEventListener('storage', syncOrders);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setOrders(loadOrders());
    setLockSeconds(getAuthLockRemainingSeconds());
  }, [isOpen]);

  // Prevent search engines from indexing the owner admin view
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, [isOpen]);

  // Countdown timer for failed-login cooldown
  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const rem = getAuthLockRemainingSeconds();
      setLockSeconds(rem);
      if (rem <= 0) {
        setAuthError('');
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockSeconds]);

  // Auto-lock admin panel after 15 minutes of inactivity
  useEffect(() => {
    if (!isOpen || !unlocked) return;
    const IDLE_LOCK_MS = 15 * 60 * 1000;
    let timeoutId = window.setTimeout(() => {
      setOwnerSessionUnlocked(false);
      setUnlocked(false);
      setPasscodeInput('');
    }, IDLE_LOCK_MS);

    const resetTimer = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setOwnerSessionUnlocked(false);
        setUnlocked(false);
        setPasscodeInput('');
      }, IDLE_LOCK_MS);
    };

    const events = ['mousedown', 'keydown', 'touchstart', 'scroll'] as const;
    for (const ev of events) {
      window.addEventListener(ev, resetTimer, { passive: true });
    }
    return () => {
      window.clearTimeout(timeoutId);
      for (const ev of events) {
        window.removeEventListener(ev, resetTimer);
      }
    };
  }, [isOpen, unlocked]);

  const kpis = useMemo(() => {
    let totalValue = 0;
    let totalPaid = 0;
    let newCount = 0;

    for (const o of orders) {
      if (o.orderStatus !== 'cancelled') {
        totalValue += o.totalAmountInr;
        totalPaid += o.paidAmountInr;
      }
      if (o.orderStatus === 'new') {
        newCount += 1;
      }
    }

    return {
      totalOrders: orders.length,
      newCount,
      totalValue,
      totalPaid,
      pendingBalance: Math.max(0, totalValue - totalPaid),
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (paymentFilter !== 'all' && order.paymentStatus !== paymentFilter) {
        return false;
      }
      if (statusFilter !== 'all' && order.orderStatus !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.customerPhone.toLowerCase().includes(q) ||
        order.cityOrAddress.toLowerCase().includes(q) ||
        order.paymentReference.toLowerCase().includes(q) ||
        order.productName.toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, paymentFilter, statusFilter]);

  if (!isOpen) return null;

  const handleUnlock = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentLock = getAuthLockRemainingSeconds();
    if (currentLock > 0) {
      setLockSeconds(currentLock);
      setAuthError(at.lockScreen.lockedOutMessage(currentLock));
      return;
    }

    if (verifyOwnerPasscode(passcodeInput)) {
      resetAuthAttempts();
      setLockSeconds(0);
      setOwnerSessionUnlocked(true);
      setUnlocked(true);
      setAuthError('');
      setPasscodeInput('');
      setOrders(loadOrders());
    } else {
      const triggeredLock = recordFailedAuthAttempt();
      setPasscodeInput('');
      if (triggeredLock > 0) {
        setLockSeconds(triggeredLock);
        setAuthError(at.lockScreen.lockedOutMessage(triggeredLock));
      } else {
        setAuthError(at.lockScreen.wrongPasscode);
      }
    }
  };

  const handleLogout = () => {
    setOwnerSessionUnlocked(false);
    setUnlocked(false);
    setPasscodeInput('');
    setAuthError('');
    onClose();
  };

  const openAddModal = () => {
    setEditingOrder(null);
    setOrderForm(buildInitialForm(null));
    setOrderModalOpen(true);
  };

  const openEditModal = (order: HoneyOrder) => {
    setEditingOrder(order);
    setOrderForm(buildInitialForm(order));
    setOrderModalOpen(true);
  };

  const handleWeightChange = (weight: OrderWeight) => {
    const unitPriceInr = WEIGHT_DEFAULT_PRICES[weight];
    const totalAmountInr = unitPriceInr * orderForm.quantity;
    setOrderForm((prev) => ({
      ...prev,
      weight,
      unitPriceInr,
      totalAmountInr,
      paidAmountInr:
        prev.paymentStatus === 'paid'
          ? totalAmountInr
          : prev.paymentStatus === 'pending'
            ? 0
            : Math.min(prev.paidAmountInr, totalAmountInr),
    }));
  };

  const handleQtyOrUnitChange = (quantity: number, unitPriceInr: number) => {
    const cleanQty = Math.max(1, quantity);
    const cleanPrice = Math.max(0, unitPriceInr);
    const totalAmountInr = cleanQty * cleanPrice;
    setOrderForm((prev) => ({
      ...prev,
      quantity: cleanQty,
      unitPriceInr: cleanPrice,
      totalAmountInr,
      paidAmountInr:
        prev.paymentStatus === 'paid'
          ? totalAmountInr
          : prev.paymentStatus === 'pending'
            ? 0
            : Math.min(prev.paidAmountInr, totalAmountInr),
    }));
  };

  const handlePaymentStatusChange = (paymentStatus: PaymentStatus) => {
    setOrderForm((prev) => ({
      ...prev,
      paymentStatus,
      paidAmountInr:
        paymentStatus === 'paid'
          ? prev.totalAmountInr
          : paymentStatus === 'pending'
            ? 0
            : prev.paidAmountInr,
    }));
  };

  const handleSaveOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingOrder) {
      const next = updateOrder(editingOrder.id, {
        customerName: orderForm.customerName.trim() || 'Customer',
        customerPhone: orderForm.customerPhone.trim(),
        cityOrAddress: orderForm.cityOrAddress.trim(),
        productName: orderForm.productName.trim() || 'Raw Multifloral Honey (Wildflower)',
        weight: orderForm.weight,
        quantity: orderForm.quantity,
        unitPriceInr: orderForm.unitPriceInr,
        totalAmountInr: orderForm.totalAmountInr,
        orderStatus: orderForm.orderStatus,
        paymentStatus: orderForm.paymentStatus,
        paymentMethod: orderForm.paymentMethod,
        paidAmountInr: orderForm.paidAmountInr,
        paymentReference: orderForm.paymentReference.trim(),
        notes: orderForm.notes.trim(),
      });
      setOrders(next);
    } else {
      addOrder({
        customerName: orderForm.customerName.trim() || 'Walk-in / Phone Customer',
        customerPhone: orderForm.customerPhone.trim(),
        cityOrAddress: orderForm.cityOrAddress.trim(),
        productName: orderForm.productName.trim() || 'Raw Multifloral Honey (Wildflower)',
        weight: orderForm.weight,
        quantity: orderForm.quantity,
        unitPriceInr: orderForm.unitPriceInr,
        totalAmountInr: orderForm.totalAmountInr,
        source: 'manual',
        orderStatus: orderForm.orderStatus,
        paymentStatus: orderForm.paymentStatus,
        paymentMethod: orderForm.paymentMethod,
        paidAmountInr: orderForm.paidAmountInr,
        paymentReference: orderForm.paymentReference.trim(),
        notes: orderForm.notes.trim(),
      });
      setOrders(loadOrders());
    }
    setOrderModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(at.dashboard.table.confirmDelete(id))) {
      setOrders(deleteOrder(id));
    }
  };

  const handleSavePin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPin.trim().length < 4) {
      setPinError(at.pinModal.pinTooShort);
      setPinMessage('');
      return;
    }
    setOwnerPasscode(newPin);
    setPinError('');
    setPinMessage(at.pinModal.pinSaved);
    setNewPin('');
  };

  const buildCustomerFollowUpUrl = (order: HoneyOrder): string => {
    const digits = order.customerPhone.replace(/\D/g, '');
    const e164 = digits.length === 10 ? `91${digits}` : digits;
    const balance = Math.max(0, order.totalAmountInr - order.paidAmountInr);
    const msg = `Hello ${order.customerName}, regarding your S.P. Sandhu Honey Bee Farm order ${order.id} (${order.productName} - ${order.weight} x ${order.quantity}, Total ₹${order.totalAmountInr}${balance > 0 ? `, Balance ₹${balance}` : ', Paid'}).`;
    return `https://wa.me/${e164}?text=${encodeURIComponent(msg)}`;
  };

  // Language switcher pill shared across Lock Screen & Dashboard
  const LanguageToggle = (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center p-0.5 rounded-lg bg-[#F3EFE4] border border-[#1F3A2B]/15"
    >
      <span className="inline-flex items-center pl-2 pr-1 text-[#1F3A2B]/70">
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors ${
          language === 'en'
            ? 'bg-[#1F3A2B] text-[#FAF7F0]'
            : 'text-[#2C2C2C]/75 hover:text-[#1F3A2B]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('pa')}
        className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors ${
          language === 'pa'
            ? 'bg-[#1F3A2B] text-[#FAF7F0]'
            : 'text-[#2C2C2C]/75 hover:text-[#1F3A2B]'
        }`}
      >
        ਪੰਜਾਬੀ
      </button>
    </div>
  );

  // Lock screen when not authenticated as Owner
  if (!unlocked) {
    return (
      <div
        className="fixed inset-0 z-50 overflow-y-auto bg-[#162B1F]/95 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="owner-lock-title"
      >
        <div className="w-full max-w-md bg-[#FAF7F0] rounded-2xl border border-[#D99B26]/40 shadow-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B87E14] bg-[#F3EFE4] px-3 py-1 rounded-full border border-[#1F3A2B]/10">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{at.lockScreen.badge}</span>
            </div>
            {LanguageToggle}
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-[#1F3A2B] text-[#D99B26] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2
              id="owner-lock-title"
              className="font-serif text-2xl font-bold text-[#1F3A2B]"
            >
              {at.lockScreen.title}
            </h2>
          </div>

          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-6">
            {at.lockScreen.subtitle}
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label
                htmlFor="owner-passcode-input"
                className="block text-sm font-medium text-[#1F3A2B] mb-1.5"
              >
                {at.lockScreen.passcodeLabel}
              </label>
              <div className="relative">
                <input
                  id="owner-passcode-input"
                  type={showPasscode ? 'text' : 'password'}
                  value={passcodeInput}
                  disabled={lockSeconds > 0}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder={at.lockScreen.passcodePlaceholder}
                  autoFocus
                  className="w-full px-3.5 py-2.5 pr-11 rounded-lg border border-[#1F3A2B]/25 bg-[#FFFFFF] disabled:bg-[#F3EFE4] text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((p) => !p)}
                  aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#2C2C2C]/60 hover:text-[#1F3A2B]"
                >
                  {showPasscode ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {(lockSeconds > 0 || authError) && (
                <p className="text-xs text-red-700 mt-1.5" role="alert">
                  {lockSeconds > 0
                    ? at.lockScreen.lockedOutMessage(lockSeconds)
                    : authError}
                </p>
              )}
              <p className="text-xs text-[#2C2C2C]/60 mt-2">{at.lockScreen.hintText}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="submit"
                disabled={lockSeconds > 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] disabled:opacity-50 text-[#162B1F] text-sm font-semibold transition-colors"
              >
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                <span>{at.lockScreen.unlockButton}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#1F3A2B]/20 text-sm font-medium text-[#1F3A2B] hover:bg-[#F3EFE4] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{at.lockScreen.cancelButton}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF7F0] text-[#2C2C2C]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-dashboard-title"
    >
      {/* Top Admin Header */}
      <header className="sticky top-0 z-20 bg-[#162B1F] text-[#FAF7F0] border-b border-[#D99B26]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <HexBeeMark className="w-7 h-7 text-[#D99B26] shrink-0" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D99B26]">
                {at.dashboard.badge}
              </p>
              <h1
                id="owner-dashboard-title"
                className="font-serif text-lg sm:text-xl font-bold text-[#FAF7F0]"
              >
                {at.dashboard.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {LanguageToggle}

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-xs sm:text-sm font-semibold transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{at.dashboard.addOrderBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => exportOrdersToCsv(orders)}
              disabled={orders.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#FAF7F0]/25 hover:bg-[#1F3A2B] disabled:opacity-45 text-xs sm:text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
              <span className="hidden sm:inline">{at.dashboard.exportCsvBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPinMessage('');
                setPinError('');
                setPinModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#FAF7F0]/25 hover:bg-[#1F3A2B] text-xs sm:text-sm font-medium transition-colors"
            >
              <KeyRound className="w-4 h-4 text-[#D99B26]" aria-hidden="true" />
              <span className="hidden md:inline">{at.dashboard.changePinBtn}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#FAF7F0]/25 hover:bg-[#1F3A2B] text-xs sm:text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{at.dashboard.backToSiteBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-700/90 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{at.dashboard.lockExitBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-[#2C2C2C]/80">
          <p>{at.dashboard.subtitle}</p>
          <p className="text-xs text-[#2C2C2C]/65 bg-[#F3EFE4] px-3 py-1.5 rounded-lg border border-[#1F3A2B]/10">
            {at.dashboard.localStorageNotice}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#2C2C2C]/65 mb-2">
              <span>{at.dashboard.kpis.totalOrders}</span>
              <Package className="w-4 h-4 text-[#B87E14]" aria-hidden="true" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-3xl font-bold text-[#1F3A2B] tabular-nums">
                {kpis.totalOrders}
              </span>
              {kpis.newCount > 0 && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-900">
                  {kpis.newCount} {at.dashboard.kpis.newCountSuffix}
                </span>
              )}
            </div>
          </div>

          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#2C2C2C]/65 mb-2">
              <span>{at.dashboard.kpis.orderValue}</span>
              <IndianRupee className="w-4 h-4 text-[#B87E14]" aria-hidden="true" />
            </div>
            <p className="font-serif text-3xl font-bold text-[#1F3A2B] tabular-nums">
              ₹{kpis.totalValue.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#2C2C2C]/65 mb-2">
              <span>{at.dashboard.kpis.paymentReceived}</span>
              <CreditCard className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            </div>
            <p className="font-serif text-3xl font-bold text-emerald-800 tabular-nums">
              ₹{kpis.totalPaid.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#2C2C2C]/65 mb-2">
              <span>{at.dashboard.kpis.pendingBalance}</span>
              <IndianRupee className="w-4 h-4 text-rose-700" aria-hidden="true" />
            </div>
            <p className="font-serif text-3xl font-bold text-rose-700 tabular-nums">
              ₹{kpis.pendingBalance.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#2C2C2C]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={at.dashboard.searchPlaceholder}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/60 text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
            />
          </div>

          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value as 'all' | PaymentStatus)}
            aria-label={at.dashboard.allPaymentStatuses}
            className="px-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/60 text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
          >
            <option value="all">{at.dashboard.allPaymentStatuses}</option>
            <option value="paid">{at.dashboard.paymentStatuses.paid}</option>
            <option value="partial">{at.dashboard.paymentStatuses.partial}</option>
            <option value="pending">{at.dashboard.paymentStatuses.pending}</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | OrderStatus)}
            aria-label={at.dashboard.allOrderStatuses}
            className="px-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/60 text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
          >
            <option value="all">{at.dashboard.allOrderStatuses}</option>
            <option value="new">{at.dashboard.orderStatuses.new}</option>
            <option value="confirmed">{at.dashboard.orderStatuses.confirmed}</option>
            <option value="dispatched">{at.dashboard.orderStatuses.dispatched}</option>
            <option value="delivered">{at.dashboard.orderStatuses.delivered}</option>
            <option value="cancelled">{at.dashboard.orderStatuses.cancelled}</option>
          </select>
        </div>

        {/* Orders & Payment List */}
        {orders.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <Package className="w-10 h-10 text-[#B87E14] mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-bold text-[#1F3A2B] mb-2">
              {at.dashboard.emptyState.title}
            </h2>
            <p className="text-sm text-[#2C2C2C]/75 leading-relaxed mb-6">
              {at.dashboard.emptyState.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{at.dashboard.emptyState.addFirstOrder}</span>
              </button>
              <button
                type="button"
                onClick={() => setOrders(seedSampleOrders())}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1F3A2B]/20 hover:bg-[#FAF7F0] text-[#1F3A2B] text-sm font-medium transition-colors"
              >
                <span>{at.dashboard.emptyState.loadSampleOrders}</span>
              </button>
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-8 text-center text-sm text-[#2C2C2C]/75">
            {at.dashboard.noMatchTitle}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F3EFE4] border-b border-[#1F3A2B]/12 text-xs font-semibold text-[#1F3A2B]">
                    <th className="py-3.5 px-4">{at.dashboard.table.orderAndDate}</th>
                    <th className="py-3.5 px-4">{at.dashboard.table.customerDetails}</th>
                    <th className="py-3.5 px-4">{at.dashboard.table.productAndQty}</th>
                    <th className="py-3.5 px-4">{at.dashboard.table.paymentDetails}</th>
                    <th className="py-3.5 px-4">{at.dashboard.table.orderStatus}</th>
                    <th className="py-3.5 px-4 text-right">{at.dashboard.table.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F3A2B]/10">
                  {filteredOrders.map((order) => {
                    const balance = Math.max(
                      0,
                      order.totalAmountInr - order.paidAmountInr,
                    );
                    const hasPhone = order.customerPhone.replace(/\D/g, '').length >= 10;

                    return (
                      <tr key={order.id} className="hover:bg-[#FAF7F0]/70 align-top">
                        {/* Order ID, Date, Source */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <p className="font-bold text-[#1F3A2B] tabular-nums">
                            {order.id}
                          </p>
                          <p className="text-xs text-[#2C2C2C]/65 mt-0.5 tabular-nums">
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                          <span className="inline-block mt-1.5 text-[11px] font-medium px-2 py-0.5 rounded bg-[#FAF7F0] border border-[#1F3A2B]/12 text-[#1F3A2B]">
                            {at.dashboard.sources[order.source]}
                          </span>
                        </td>

                        {/* Customer Details */}
                        <td className="py-4 px-4 min-w-[200px]">
                          <p className="font-semibold text-[#1F3A2B]">
                            {order.customerName}
                          </p>
                          <p className="text-xs text-[#2C2C2C]/75 mt-0.5 tabular-nums">
                            {order.customerPhone || at.dashboard.table.noPhone}
                          </p>
                          <p className="text-xs text-[#2C2C2C]/65 mt-0.5">
                            {order.cityOrAddress || at.dashboard.table.noCity}
                          </p>
                          {hasPhone && (
                            <div className="flex items-center gap-2 mt-2">
                              <a
                                href={`tel:${order.customerPhone.replace(/[^\d+]/g, '')}`}
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1F3A2B] hover:text-[#B87E14] underline underline-offset-2"
                              >
                                <Phone className="w-3 h-3" aria-hidden="true" />
                                <span>Call</span>
                              </a>
                              <a
                                href={buildCustomerFollowUpUrl(order)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 hover:text-emerald-600 underline underline-offset-2"
                              >
                                <MessageCircle className="w-3 h-3" aria-hidden="true" />
                                <span>{at.dashboard.table.whatsappFollowUp}</span>
                              </a>
                            </div>
                          )}
                        </td>

                        {/* Order Items & Total */}
                        <td className="py-4 px-4 min-w-[190px]">
                          <p className="font-medium text-[#1F3A2B]">
                            {order.productName}
                          </p>
                          <p className="text-xs text-[#2C2C2C]/75 mt-0.5 tabular-nums">
                            {order.weight} &times; {order.quantity} (₹
                            {order.unitPriceInr})
                          </p>
                          <p className="text-sm font-bold text-[#1F3A2B] mt-1 tabular-nums">
                            ₹{order.totalAmountInr.toLocaleString('en-IN')}
                          </p>
                          {order.notes && (
                            <p className="text-xs text-[#2C2C2C]/65 mt-1 italic">
                              {order.notes}
                            </p>
                          )}
                        </td>

                        {/* Payment Details */}
                        <td className="py-4 px-4 min-w-[210px]">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                            <span
                              className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full border ${PAYMENT_BADGE_CLASSES[order.paymentStatus]}`}
                            >
                              {at.dashboard.paymentStatuses[order.paymentStatus]}
                            </span>
                            <span className="text-xs text-[#2C2C2C]/75">
                              {at.dashboard.paymentMethods[order.paymentMethod]}
                            </span>
                          </div>
                          <div className="text-xs space-y-0.5 tabular-nums">
                            <p className="text-emerald-800 font-medium">
                              {at.dashboard.table.paidLabel}: ₹
                              {order.paidAmountInr.toLocaleString('en-IN')}
                            </p>
                            <p
                              className={
                                balance > 0
                                  ? 'text-rose-700 font-medium'
                                  : 'text-[#2C2C2C]/60'
                              }
                            >
                              {at.dashboard.table.balanceLabel}: ₹
                              {balance.toLocaleString('en-IN')}
                            </p>
                            {order.paymentReference && (
                              <p className="text-[#2C2C2C]/70 break-all">
                                {at.dashboard.table.refLabel}: {order.paymentReference}
                              </p>
                            )}
                          </div>
                        </td>

                        {/* Order Status Selector */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              setOrders(
                                updateOrder(order.id, {
                                  orderStatus: e.target.value as OrderStatus,
                                }),
                              )
                            }
                            aria-label={`${at.dashboard.table.orderStatus} ${order.id}`}
                            className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#D99B26] ${ORDER_STATUS_CLASSES[order.orderStatus]}`}
                          >
                            {(Object.keys(at.dashboard.orderStatuses) as OrderStatus[]).map(
                              (st) => (
                                <option key={st} value={st}>
                                  {at.dashboard.orderStatuses[st]}
                                </option>
                              ),
                            )}
                          </select>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(order)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#1F3A2B]/20 hover:bg-[#F3EFE4] text-xs font-semibold text-[#1F3A2B] transition-colors"
                            >
                              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{at.dashboard.table.editBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(order.id)}
                              aria-label={`${at.dashboard.table.deleteBtn} ${order.id}`}
                              className="inline-flex items-center justify-center p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-700 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Add / Edit Order & Payment Modal */}
      {orderModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#162B1F]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-[#FFFFFF] rounded-2xl border border-[#1F3A2B]/15 shadow-2xl p-6 sm:p-7 my-8">
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#1F3A2B]/10">
              <h2 className="font-serif text-xl font-bold text-[#1F3A2B]">
                {editingOrder
                  ? at.orderModal.editTitle(editingOrder.id)
                  : at.orderModal.addTitle}
              </h2>
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                className="p-1.5 rounded-lg text-[#2C2C2C]/65 hover:bg-[#FAF7F0] hover:text-[#1F3A2B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.customerName}
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.customerName}
                    onChange={(e) =>
                      setOrderForm((p) => ({ ...p, customerName: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.customerPhone}
                  </label>
                  <input
                    type="tel"
                    value={orderForm.customerPhone}
                    onChange={(e) =>
                      setOrderForm((p) => ({ ...p, customerPhone: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                  {at.orderModal.cityOrAddress}
                </label>
                <input
                  type="text"
                  value={orderForm.cityOrAddress}
                  onChange={(e) =>
                    setOrderForm((p) => ({ ...p, cityOrAddress: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#1F3A2B]/10">
                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.weight}
                  </label>
                  <select
                    value={orderForm.weight}
                    onChange={(e) => handleWeightChange(e.target.value as OrderWeight)}
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  >
                    <option value="500g">500g (₹400)</option>
                    <option value="1kg">1kg (₹600)</option>
                    <option value="Bulk">Bulk</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.quantity}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={orderForm.quantity}
                    onChange={(e) =>
                      handleQtyOrUnitChange(
                        Number.parseInt(e.target.value, 10) || 1,
                        orderForm.unitPriceInr,
                      )
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.unitPrice}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={orderForm.unitPriceInr}
                    onChange={(e) =>
                      handleQtyOrUnitChange(
                        orderForm.quantity,
                        Number.parseInt(e.target.value, 10) || 0,
                      )
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.totalAmount}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={orderForm.totalAmountInr}
                    onChange={(e) => {
                      const total = Math.max(0, Number.parseInt(e.target.value, 10) || 0);
                      setOrderForm((p) => ({
                        ...p,
                        totalAmountInr: total,
                        paidAmountInr: p.paymentStatus === 'paid' ? total : p.paidAmountInr,
                      }));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>
              </div>

              {/* Payment & Order Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#1F3A2B]/10">
                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.paymentStatus}
                  </label>
                  <select
                    value={orderForm.paymentStatus}
                    onChange={(e) =>
                      handlePaymentStatusChange(e.target.value as PaymentStatus)
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  >
                    <option value="paid">{at.dashboard.paymentStatuses.paid}</option>
                    <option value="partial">{at.dashboard.paymentStatuses.partial}</option>
                    <option value="pending">{at.dashboard.paymentStatuses.pending}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.paymentMethod}
                  </label>
                  <select
                    value={orderForm.paymentMethod}
                    onChange={(e) =>
                      setOrderForm((p) => ({
                        ...p,
                        paymentMethod: e.target.value as PaymentMethod,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  >
                    <option value="upi">{at.dashboard.paymentMethods.upi}</option>
                    <option value="cash_on_delivery">
                      {at.dashboard.paymentMethods.cash_on_delivery}
                    </option>
                    <option value="bank_transfer">
                      {at.dashboard.paymentMethods.bank_transfer}
                    </option>
                    <option value="pending">{at.dashboard.paymentMethods.pending}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.paidAmount}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={orderForm.paidAmountInr}
                    onChange={(e) =>
                      setOrderForm((p) => ({
                        ...p,
                        paidAmountInr: Math.max(
                          0,
                          Number.parseInt(e.target.value, 10) || 0,
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.paymentReference}
                  </label>
                  <input
                    type="text"
                    value={orderForm.paymentReference}
                    onChange={(e) =>
                      setOrderForm((p) => ({ ...p, paymentReference: e.target.value }))
                    }
                    placeholder={at.orderModal.paymentReferencePlaceholder}
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                    {at.orderModal.orderStatus}
                  </label>
                  <select
                    value={orderForm.orderStatus}
                    onChange={(e) =>
                      setOrderForm((p) => ({
                        ...p,
                        orderStatus: e.target.value as OrderStatus,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                  >
                    {(Object.keys(at.dashboard.orderStatuses) as OrderStatus[]).map(
                      (st) => (
                        <option key={st} value={st}>
                          {at.dashboard.orderStatuses[st]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F3A2B] mb-1">
                  {at.orderModal.notes}
                </label>
                <textarea
                  rows={2}
                  value={orderForm.notes}
                  onChange={(e) =>
                    setOrderForm((p) => ({ ...p, notes: e.target.value }))
                  }
                  placeholder={at.orderModal.notesPlaceholder}
                  className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1F3A2B]/10">
                <button
                  type="button"
                  onClick={() => setOrderModalOpen(false)}
                  className="px-4 py-2.5 rounded-lg border border-[#1F3A2B]/20 text-sm font-medium text-[#1F3A2B] hover:bg-[#FAF7F0]"
                >
                  {at.orderModal.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors"
                >
                  {at.orderModal.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change PIN Modal */}
      {pinModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#162B1F]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm bg-[#FFFFFF] rounded-2xl border border-[#1F3A2B]/15 shadow-2xl p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-serif text-lg font-bold text-[#1F3A2B]">
                {at.pinModal.title}
              </h2>
              <button
                type="button"
                onClick={() => setPinModalOpen(false)}
                className="p-1 rounded-lg text-[#2C2C2C]/65 hover:bg-[#FAF7F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F3A2B] mb-1.5">
                  {at.pinModal.newPinLabel}
                </label>
                <input
                  type="password"
                  value={newPin}
                  onChange={(e) => {
                    setNewPin(e.target.value);
                    setPinError('');
                    setPinMessage('');
                  }}
                  placeholder={at.pinModal.newPinPlaceholder}
                  className="w-full px-3 py-2 rounded-lg border border-[#1F3A2B]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#D99B26]"
                />
                {pinError && <p className="text-xs text-red-700 mt-1">{pinError}</p>}
                {pinMessage && (
                  <p className="text-xs text-emerald-700 mt-1">{pinMessage}</p>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPinModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#1F3A2B]/20 text-xs font-medium text-[#1F3A2B]"
                >
                  {at.orderModal.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-xs font-semibold"
                >
                  {at.pinModal.savePinBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
