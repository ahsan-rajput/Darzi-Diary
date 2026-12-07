// Fake data for the static version. Later this comes from AsyncStorage.

// Which measurements each garment has (the keys are translated in i18n.js).
export const garmentFields = {
  kameez: ['length', 'chest', 'shoulder', 'sleeve', 'neck', 'ghera'],
  shalwar: ['length', 'waist', 'ankle'],
  waistcoat: ['length', 'chest', 'shoulder'],
  shirt: ['length', 'chest', 'shoulder', 'sleeve', 'neck'],
  pant: ['length', 'waist', 'hip', 'thigh', 'ankle'],
  coat: ['length', 'chest', 'shoulder', 'sleeve', 'waist'],
  sherwani: ['length', 'chest', 'shoulder', 'sleeve', 'neck', 'waist'],
};

export const customers = [
  { id: '1', name: 'Ali Raza', phone: '0300 1234567', garment: 'kameez',
    sizes: { length: 42, chest: 40, shoulder: 18, sleeve: 24 } },
  { id: '2', name: 'Bilal Ahmad', phone: '0321 7654321', garment: 'shalwar',
    sizes: { length: 41, waist: 34, ankle: 9 } },
  { id: '3', name: 'Usman Tariq', phone: '0333 1112223', garment: 'waistcoat',
    sizes: { length: 26, chest: 42, shoulder: 18 } },
  // No orders yet: shows the empty state on Customer Detail.
  { id: '4', name: 'Hamza Khan', phone: '0345 9876543', garment: 'kameez',
    sizes: { length: 43, chest: 41, shoulder: 18, sleeve: 25 } },
];

// Dates are made relative to today so the demo always matches its labels
// (a "due today" order really is due today, a "late" order is really in the past).
const dateFromToday = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}-${mm}-${d.getFullYear()}`;
};

// customerId points to customers[].id. "Upcoming" is kept in date order (the late one first).
export const orders = [
  { id: 'o1', customerId: '1', garment: 'kameez', status: 'stitching', due: dateFromToday(0), group: 'today', late: false, total: 4500, advance: 2000, paid: 0, cloth: 'Wash and wear, grey', notes: 'Collar band, side pockets' },
  { id: 'o3', customerId: '2', garment: 'shalwar', status: 'ready', due: dateFromToday(-2), group: 'upcoming', late: true, total: 5000, advance: 1500, paid: 500, cloth: 'White boski', notes: 'Wide shalwar' },
  { id: 'o2', customerId: '3', garment: 'waistcoat', status: 'cutting', due: dateFromToday(3), group: 'upcoming', late: false, total: 3000, advance: 2000, paid: 0, cloth: 'Black cotton', notes: 'Four buttons' },
];

// Pending = total - advance - payments recorded later.
export const pending = (o) => o.total - o.advance - o.paid;

export const customerName = (o) => customers.find((c) => c.id === o.customerId)?.name ?? '';
export const customerPhone = (o) => customers.find((c) => c.id === o.customerId)?.phone ?? '';

// Money received so far = advance + payments recorded later (static: treated as this month's earnings).
export const collected = (o) => o.advance + o.paid;
