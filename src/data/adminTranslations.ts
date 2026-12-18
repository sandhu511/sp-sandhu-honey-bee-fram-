import type { Language } from '../context/LanguageContext';
import type { OrderSource, OrderStatus, PaymentMethod, PaymentStatus } from './ordersStore';

export interface AdminTranslations {
  footerOwnerLink: string;
  lockScreen: {
    badge: string;
    title: string;
    subtitle: string;
    passcodeLabel: string;
    passcodePlaceholder: string;
    unlockButton: string;
    cancelButton: string;
    wrongPasscode: string;
    lockedOutMessage: (seconds: number) => string;
    hintText: string;
  };
  dashboard: {
    badge: string;
    title: string;
    subtitle: string;
    localStorageNotice: string;
    addOrderBtn: string;
    exportCsvBtn: string;
    changePinBtn: string;
    lockExitBtn: string;
    backToSiteBtn: string;
    searchPlaceholder: string;
    allPaymentStatuses: string;
    allOrderStatuses: string;
    kpis: {
      totalOrders: string;
      newCountSuffix: string;
      orderValue: string;
      paymentReceived: string;
      pendingBalance: string;
    };
    emptyState: {
      title: string;
      description: string;
      addFirstOrder: string;
      loadSampleOrders: string;
    };
    noMatchTitle: string;
    table: {
      orderAndDate: string;
      customerDetails: string;
      productAndQty: string;
      paymentDetails: string;
      orderStatus: string;
      actions: string;
      paidLabel: string;
      balanceLabel: string;
      refLabel: string;
      editBtn: string;
      deleteBtn: string;
      confirmDelete: (id: string) => string;
      whatsappFollowUp: string;
      noPhone: string;
      noCity: string;
    };
    orderStatuses: Record<OrderStatus, string>;
    paymentStatuses: Record<PaymentStatus, string>;
    paymentMethods: Record<PaymentMethod, string>;
    sources: Record<OrderSource, string>;
  };
  orderModal: {
    addTitle: string;
    editTitle: (id: string) => string;
    customerName: string;
    customerPhone: string;
    cityOrAddress: string;
    productName: string;
    weight: string;
    quantity: string;
    unitPrice: string;
    totalAmount: string;
    orderStatus: string;
    paymentStatus: string;
    paymentMethod: string;
    paidAmount: string;
    paymentReference: string;
    paymentReferencePlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    saveBtn: string;
    cancelBtn: string;
  };
  pinModal: {
    title: string;
    newPinLabel: string;
    newPinPlaceholder: string;
    pinTooShort: string;
    pinSaved: string;
    savePinBtn: string;
  };
}

export const ADMIN_TRANSLATIONS: Record<Language, AdminTranslations> = {
  en: {
    footerOwnerLink: 'Admin Panel',
    lockScreen: {
      badge: 'Owner-Only Access',
      title: 'Owner Order & Payment Panel',
      subtitle:
        'Protected workspace for S.P. Sandhu Honey Bee Farm. Enter your owner passcode to view customer orders and payment details.',
      passcodeLabel: 'Owner Passcode',
      passcodePlaceholder: 'Enter passcode',
      unlockButton: 'Unlock Owner Panel',
      cancelButton: 'Back to Website',
      wrongPasscode: 'Incorrect passcode. Please try again.',
      lockedOutMessage: (seconds) =>
        `Too many failed attempts. Try again in ${seconds}s.`,
      hintText: 'Restricted to authorized farm owner only.',
    },
    dashboard: {
      badge: 'Owner Admin Panel',
      title: 'Orders & Payment Dashboard',
      subtitle:
        'Track customer order details, UPI/COD/bank payments, and pending balances in one private view.',
      localStorageNotice:
        'Orders from website WhatsApp clicks, inquiry forms, and manual entries are stored in this browser (localStorage).',
      addOrderBtn: 'Add Order',
      exportCsvBtn: 'Export CSV',
      changePinBtn: 'Change PIN',
      lockExitBtn: 'Lock & Logout',
      backToSiteBtn: 'Back to Website',
      searchPlaceholder: 'Search by Order ID, customer name, phone, city, or UPI ref...',
      allPaymentStatuses: 'All Payments',
      allOrderStatuses: 'All Order Statuses',
      kpis: {
        totalOrders: 'Total Orders',
        newCountSuffix: 'new',
        orderValue: 'Total Order Value',
        paymentReceived: 'Payments Received',
        pendingBalance: 'Pending Payment',
      },
      emptyState: {
        title: 'No orders recorded yet',
        description:
          'When visitors click "Order on WhatsApp", submit the inquiry form, or when you add an order manually, every order and payment detail appears here.',
        addFirstOrder: 'Add Order Manually',
        loadSampleOrders: 'Load Sample Demo Orders',
      },
      noMatchTitle: 'No matching orders found for your current filters.',
      table: {
        orderAndDate: 'Order / Source',
        customerDetails: 'Customer Details',
        productAndQty: 'Order Items & Total',
        paymentDetails: 'Payment Details',
        orderStatus: 'Order Status',
        actions: 'Actions',
        paidLabel: 'Paid',
        balanceLabel: 'Balance',
        refLabel: 'Ref / Txn',
        editBtn: 'Edit / Payment',
        deleteBtn: 'Delete',
        confirmDelete: (id) => `Delete order ${id}? This cannot be undone.`,
        whatsappFollowUp: 'WhatsApp',
        noPhone: 'Phone not added',
        noCity: 'City/address not added',
      },
      orderStatuses: {
        new: 'New',
        confirmed: 'Confirmed',
        dispatched: 'Dispatched',
        delivered: 'Delivered',
        cancelled: 'Cancelled',
      },
      paymentStatuses: {
        paid: 'Paid',
        partial: 'Partial',
        pending: 'Pending',
      },
      paymentMethods: {
        upi: 'UPI / GPay / PhonePe',
        cash_on_delivery: 'Cash on Delivery',
        bank_transfer: 'Bank Transfer',
        pending: 'Not Collected Yet',
      },
      sources: {
        whatsapp_button: 'Website WhatsApp',
        inquiry_form: 'Inquiry Form',
        manual: 'Manual Entry',
      },
    },
    orderModal: {
      addTitle: 'Add New Order & Payment',
      editTitle: (id) => `Update Order & Payment — ${id}`,
      customerName: 'Customer Name',
      customerPhone: 'Phone / WhatsApp Number',
      cityOrAddress: 'City / Delivery Address',
      productName: 'Product',
      weight: 'Jar Weight',
      quantity: 'Quantity',
      unitPrice: 'Unit Price (₹)',
      totalAmount: 'Total Amount (₹)',
      orderStatus: 'Order Status',
      paymentStatus: 'Payment Status',
      paymentMethod: 'Payment Method',
      paidAmount: 'Amount Received (₹)',
      paymentReference: 'UPI / Transaction / Receipt Ref',
      paymentReferencePlaceholder: 'e.g. UPI/435219804412 or Cash',
      notes: 'Owner Notes',
      notesPlaceholder: 'Delivery timing, bottle count, advance details...',
      saveBtn: 'Save Order & Payment',
      cancelBtn: 'Cancel',
    },
    pinModal: {
      title: 'Change Owner Passcode',
      newPinLabel: 'New Passcode (minimum 4 characters)',
      newPinPlaceholder: 'Enter new passcode',
      pinTooShort: 'Passcode must be at least 4 characters.',
      pinSaved: 'Owner passcode updated.',
      savePinBtn: 'Update Passcode',
    },
  },

  pa: {
    footerOwnerLink: 'ਐਡਮਿਨ ਪੈਨਲ',
    lockScreen: {
      badge: 'ਸਿਰਫ਼ ਮਾਲਕ ਲਈ',
      title: 'ਮਾਲਕ ਆਰਡਰ ਅਤੇ ਭੁਗਤਾਨ ਪੈਨਲ',
      subtitle:
        'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ ਦਾ ਪ੍ਰਾਈਵੇਟ ਡੈਸ਼ਬੋਰਡ। ਗਾਹਕਾਂ ਦੇ ਆਰਡਰ ਅਤੇ ਪੇਮੈਂਟ ਵੇਰਵੇ ਦੇਖਣ ਲਈ ਆਪਣਾ ਪਾਸਕੋਡ ਦਰਜ ਕਰੋ।',
      passcodeLabel: 'ਮਾਲਕ ਪਾਸਕੋਡ',
      passcodePlaceholder: 'ਪਾਸਕੋਡ ਦਰਜ ਕਰੋ',
      unlockButton: 'ਐਡਮਿਨ ਪੈਨਲ ਖੋਲ੍ਹੋ',
      cancelButton: 'ਵੈੱਬਸਾਈਟ ’ਤੇ ਵਾਪਸ ਜਾਓ',
      wrongPasscode: 'ਗਲਤ ਪਾਸਕੋਡ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      lockedOutMessage: (seconds) =>
        `ਬਹੁਤ ਵਾਰ ਗਲਤ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ ਗਈ। ${seconds} ਸਕਿੰਟਾਂ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।`,
      hintText: 'ਸਿਰਫ਼ ਅਧਿਕਾਰਤ ਫਾਰਮ ਮਾਲਕ ਲਈ।',
    },
    dashboard: {
      badge: 'ਮਾਲਕ ਐਡਮਿਨ ਪੈਨਲ',
      title: 'ਆਰਡਰ ਅਤੇ ਭੁਗਤਾਨ ਡੈਸ਼ਬੋਰਡ',
      subtitle:
        'ਗਾਹਕਾਂ ਦੇ ਆਰਡਰ ਵੇਰਵੇ, UPI/COD/ਬੈਂਕ ਭੁਗਤਾਨ ਅਤੇ ਬਾਕੀ ਰਕਮ ਇੱਕੋ ਥਾਂ ’ਤੇ ਦੇਖੋ।',
      localStorageNotice:
        'ਵੈੱਬਸਾਈਟ ਵਟਸਐਪ ਕਲਿੱਕ, ਪੁੱਛਗਿੱਛ ਫਾਰਮ ਅਤੇ ਮੈਨੂਅਲ ਆਰਡਰ ਇਸ ਬ੍ਰਾਊਜ਼ਰ (localStorage) ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਹੁੰਦੇ ਹਨ।',
      addOrderBtn: 'ਨਵਾਂ ਆਰਡਰ ਜੋੜੋ',
      exportCsvBtn: 'CSV ਡਾਊਨਲੋਡ',
      changePinBtn: 'PIN ਬਦਲੋ',
      lockExitBtn: 'ਲੌਕ ਅਤੇ ਲੌਗਆਊਟ',
      backToSiteBtn: 'ਵੈੱਬਸਾਈਟ ’ਤੇ ਵਾਪਸ',
      searchPlaceholder: 'ਆਰਡਰ ID, ਨਾਮ, ਫ਼ੋਨ, ਸ਼ਹਿਰ ਜਾਂ UPI ਨੰਬਰ ਨਾਲ ਖੋਜੋ...',
      allPaymentStatuses: 'ਸਾਰੇ ਭੁਗਤਾਨ',
      allOrderStatuses: 'ਸਾਰੇ ਆਰਡਰ ਸਟੇਟਸ',
      kpis: {
        totalOrders: 'ਕੁੱਲ ਆਰਡਰ',
        newCountSuffix: 'ਨਵੇਂ',
        orderValue: 'ਕੁੱਲ ਆਰਡਰ ਰਕਮ',
        paymentReceived: 'ਪ੍ਰਾਪਤ ਭੁਗਤਾਨ',
        pendingBalance: 'ਬਾਕੀ ਭੁਗਤਾਨ',
      },
      emptyState: {
        title: 'ਹਾਲੇ ਕੋਈ ਆਰਡਰ ਦਰਜ ਨਹੀਂ ਹੋਇਆ',
        description:
          'ਜਦੋਂ ਗਾਹਕ "ਵਟਸਐਪ ’ਤੇ ਆਰਡਰ" ਦਬਾਉਂਦੇ ਹਨ, ਫਾਰਮ ਭਰਦੇ ਹਨ ਜਾਂ ਤੁਸੀਂ ਖੁਦ ਆਰਡਰ ਜੋੜਦੇ ਹੋ, ਤਾਂ ਸਾਰੇ ਆਰਡਰ ਅਤੇ ਭੁਗਤਾਨ ਵੇਰਵੇ ਇੱਥੇ ਦਿਸਣਗੇ।',
        addFirstOrder: 'ਆਰਡਰ ਖੁਦ ਜੋੜੋ',
        loadSampleOrders: 'ਨਮੂਨਾ ਆਰਡਰ ਦੇਖੋ',
      },
      noMatchTitle: 'ਤੁਹਾਡੀ ਖੋਜ ਮੁਤਾਬਕ ਕੋਈ ਆਰਡਰ ਨਹੀਂ ਮਿਲਿਆ।',
      table: {
        orderAndDate: 'ਆਰਡਰ / ਸਰੋਤ',
        customerDetails: 'ਗਾਹਕ ਦੇ ਵੇਰਵੇ',
        productAndQty: 'ਉਤਪਾਦ ਅਤੇ ਕੁੱਲ ਰਕਮ',
        paymentDetails: 'ਭੁਗਤਾਨ ਵੇਰਵੇ',
        orderStatus: 'ਆਰਡਰ ਸਟੇਟਸ',
        actions: 'ਕਾਰਵਾਈ',
        paidLabel: 'ਪ੍ਰਾਪਤ',
        balanceLabel: 'ਬਾਕੀ',
        refLabel: 'ਰੈਫ਼ / Txn',
        editBtn: 'ਸੋਧੋ / ਪੇਮੈਂਟ',
        deleteBtn: 'ਮਿਟਾਓ',
        confirmDelete: (id) => `ਕੀ ਆਰਡਰ ${id} ਮਿਟਾਉਣਾ ਹੈ? ਇਹ ਵਾਪਸ ਨਹੀਂ ਆਵੇਗਾ।`,
        whatsappFollowUp: 'ਵਟਸਐਪ',
        noPhone: 'ਫ਼ੋਨ ਦਰਜ ਨਹੀਂ',
        noCity: 'ਸ਼ਹਿਰ/ਪਤਾ ਦਰਜ ਨਹੀਂ',
      },
      orderStatuses: {
        new: 'ਨਵਾਂ',
        confirmed: 'ਪੱਕਾ',
        dispatched: 'ਭੇਜਿਆ ਗਿਆ',
        delivered: 'ਪਹੁੰਚ ਗਿਆ',
        cancelled: 'ਰੱਦ',
      },
      paymentStatuses: {
        paid: 'ਭੁਗਤਾਨ ਪੂਰਾ',
        partial: 'ਅੱਧਾ ਭੁਗਤਾਨ',
        pending: 'ਬਾਕੀ ਹੈ',
      },
      paymentMethods: {
        upi: 'UPI / GPay / PhonePe',
        cash_on_delivery: 'ਕੈਸ਼ ਆਨ ਡਿਲੀਵਰੀ (COD)',
        bank_transfer: 'ਬੈਂਕ ਟ੍ਰਾਂਸਫਰ',
        pending: 'ਹਾਲੇ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋਇਆ',
      },
      sources: {
        whatsapp_button: 'ਵੈੱਬਸਾਈਟ ਵਟਸਐਪ',
        inquiry_form: 'ਪੁੱਛਗਿੱਛ ਫਾਰਮ',
        manual: 'ਮੈਨੂਅਲ ਐਂਟਰੀ',
      },
    },
    orderModal: {
      addTitle: 'ਨਵਾਂ ਆਰਡਰ ਅਤੇ ਭੁਗਤਾਨ ਜੋੜੋ',
      editTitle: (id) => `ਆਰਡਰ ਅਤੇ ਭੁਗਤਾਨ ਅੱਪਡੇਟ — ${id}`,
      customerName: 'ਗਾਹਕ ਦਾ ਨਾਮ',
      customerPhone: 'ਫ਼ੋਨ / ਵਟਸਐਪ ਨੰਬਰ',
      cityOrAddress: 'ਸ਼ਹਿਰ / ਡਿਲੀਵਰੀ ਪਤਾ',
      productName: 'ਉਤਪਾਦ',
      weight: 'ਜਾਰ ਵਜ਼ਨ',
      quantity: 'ਗਿਣਤੀ',
      unitPrice: 'ਪ੍ਰਤੀ ਜਾਰ ਕੀਮਤ (₹)',
      totalAmount: 'ਕੁੱਲ ਰਕਮ (₹)',
      orderStatus: 'ਆਰਡਰ ਸਟੇਟਸ',
      paymentStatus: 'ਭੁਗਤਾਨ ਸਟੇਟਸ',
      paymentMethod: 'ਭੁਗਤਾਨ ਦਾ ਤਰੀਕਾ',
      paidAmount: 'ਪ੍ਰਾਪਤ ਰਕਮ (₹)',
      paymentReference: 'UPI / ਟ੍ਰਾਂਜ਼ੈਕਸ਼ਨ / ਰਸੀਦ ਨੰਬਰ',
      paymentReferencePlaceholder: 'ਜਿਵੇਂ UPI/435219804412 ਜਾਂ ਨਕਦ',
      notes: 'ਮਾਲਕ ਨੋਟਸ',
      notesPlaceholder: 'ਡਿਲੀਵਰੀ ਸਮਾਂ, ਜਾਰ ਗਿਣਤੀ ਜਾਂ ਐਡਵਾਂਸ ਵੇਰਵਾ...',
      saveBtn: 'ਆਰਡਰ ਅਤੇ ਭੁਗਤਾਨ ਸੇਵ ਕਰੋ',
      cancelBtn: 'ਰੱਦ ਕਰੋ',
    },
    pinModal: {
      title: 'ਮਾਲਕ ਪਾਸਕੋਡ ਬਦਲੋ',
      newPinLabel: 'ਨਵਾਂ ਪਾਸਕੋਡ (ਘੱਟੋ-ਘੱਟ 4 ਅੱਖਰ)',
      newPinPlaceholder: 'ਨਵਾਂ ਪਾਸਕੋਡ ਲਿਖੋ',
      pinTooShort: 'ਪਾਸਕੋਡ ਘੱਟੋ-ਘੱਟ 4 ਅੱਖਰਾਂ ਦਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
      pinSaved: 'ਮਾਲਕ ਪਾਸਕੋਡ ਅੱਪਡੇਟ ਹੋ ਗਿਆ।',
      savePinBtn: 'ਪਾਸਕੋਡ ਸੇਵ ਕਰੋ',
    },
  },
};
