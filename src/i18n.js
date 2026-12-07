import React, { createContext, useContext, useState } from 'react';

// All text lives here. To add a word: add the same key in both en and ur.
const strings = {
  en: {
    app: 'Darzi Diary', toggle: 'اردو', home: 'Home', customers: 'Customers', payments: 'Payments',
    today: 'Due today', upcoming: 'Upcoming', newOrder: 'New order', addCustomer: 'Add customer',
    searchName: 'Search by name', totalPending: 'Total pending', edit: 'Edit', measurements: 'measurements',
    orders: 'Orders', clothType: 'Cloth type', designNotes: 'Design notes', deliveryDate: 'Delivery date',
    totalAmount: 'Total amount', advance: 'Advance', saveOrder: 'Save order', status: 'Status',
    recordPayment: 'Record payment', pending: 'Pending', total: 'Total', paidLater: 'Paid later',
    due: 'Due', late: 'late', left: 'left', rs: 'Rs', back: 'Back',
    kameez: 'Kameez', shalwar: 'Shalwar kameez', waistcoat: 'Waistcoat', shirt: 'Shirt', pant: 'Pant', coat: 'Coat', sherwani: 'Sherwani',
    cutting: 'Cutting', stitching: 'Stitching', ready: 'Ready', delivered: 'Delivered',
    length: 'Length', chest: 'Chest', shoulder: 'Shoulder', sleeve: 'Sleeve', waist: 'Waist', ankle: 'Ankle', neck: 'Neck', ghera: 'Ghera', hip: 'Hip', thigh: 'Thigh',
    name: 'Name', phone: 'Phone number', garment: 'Garment', save: 'Save', addExtra: '+ Add extra measurement', extraName: 'Name (e.g. Cuff)', extraValue: 'Size',
    noDeliveries: 'No deliveries yet. Add your first order.', nothingHere: 'No orders here.',
    noCustomers: 'No customers yet. Tap Add customer.', noMatch: 'No customer found.',
    noOrders: 'No orders yet.', noPending: 'No pending payments.', notFound: 'Record not found.',
    customer: 'Customer', monthEarnings: 'This month\'s earnings', collected: 'collected so far',
    messageCustomer: 'Message customer', readyMsg: 'Assalam o Alaikum, your order is ready for pickup. - Darzi Diary',
  },
  ur: {
    app: 'درزی ڈائری', toggle: 'English', home: 'ہوم', customers: 'کسٹمرز', payments: 'ادائیگیاں',
    today: 'آج کی ڈیلیوری', upcoming: 'آنے والے آرڈر', newOrder: 'نیا آرڈر', addCustomer: 'کسٹمر شامل کریں',
    searchName: 'نام سے تلاش کریں', totalPending: 'کل بقایا', edit: 'ترمیم', measurements: 'کا ناپ',
    orders: 'آرڈرز', clothType: 'کپڑے کی قسم', designNotes: 'ڈیزائن نوٹس', deliveryDate: 'ڈیلیوری کی تاریخ',
    totalAmount: 'کل رقم', advance: 'ایڈوانس', saveOrder: 'آرڈر محفوظ کریں', status: 'حالت',
    recordPayment: 'ادائیگی درج کریں', pending: 'بقایا', total: 'کل', paidLater: 'بعد میں ادا',
    due: 'تاریخ', late: 'لیٹ', left: 'باقی', rs: 'روپے', back: 'واپس',
    kameez: 'قمیض', shalwar: 'شلوار قمیض', waistcoat: 'ویسٹ کوٹ', shirt: 'شرٹ', pant: 'پینٹ', coat: 'کوٹ', sherwani: 'شیروانی',
    cutting: 'کٹائی', stitching: 'سلائی', ready: 'تیار', delivered: 'ڈیلیور ہو گیا',
    length: 'لمبائی', chest: 'چھاتی', shoulder: 'کندھا', sleeve: 'بازو', waist: 'کمر', ankle: 'پائنچہ', neck: 'گلا', ghera: 'گھیر', hip: 'ہپ', thigh: 'ران',
    name: 'نام', phone: 'فون نمبر', garment: 'لباس', save: 'محفوظ کریں', addExtra: '+ اضافی ناپ شامل کریں', extraName: 'نام (مثلاً کف)', extraValue: 'ناپ',
    noDeliveries: 'ابھی کوئی ڈیلیوری نہیں۔ اپنا پہلا آرڈر شامل کریں۔', nothingHere: 'یہاں کوئی آرڈر نہیں۔',
    noCustomers: 'ابھی کوئی کسٹمر نہیں۔ کسٹمر شامل کریں پر ٹیپ کریں۔', noMatch: 'کوئی کسٹمر نہیں ملا۔',
    noOrders: 'ابھی کوئی آرڈر نہیں۔', noPending: 'کوئی بقایا ادائیگی نہیں۔', notFound: 'ریکارڈ نہیں ملا۔',
    customer: 'کسٹمر', monthEarnings: 'اس مہینے کی کمائی', collected: 'اب تک وصول',
    messageCustomer: 'کسٹمر کو پیغام', readyMsg: 'السلام علیکم، آپ کا آرڈر تیار ہے، تشریف لے آئیں۔ - درزی ڈائری',
  },
};

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');
  const ur = lang === 'ur';
  const value = {
    ur,
    toggle: () => setLang(ur ? 'en' : 'ur'),
    // If a key is missing in Urdu, show the English text; if it is missing everywhere, show the key itself.
    t: (key) => strings[lang][key] ?? strings.en[key] ?? key,
    row: { flexDirection: ur ? 'row-reverse' : 'row' },  // flips rows for right-to-left
    align: { textAlign: ur ? 'right' : 'left' },          // flips text alignment
  };
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
