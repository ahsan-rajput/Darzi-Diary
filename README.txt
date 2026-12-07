DARZI DIARY - static version (English + Urdu) - Expo Router

RUN
1) npm install
2) npx expo start --clear
   Scan the QR code with Expo Go (phone and laptop on the same Wi-Fi).

STRUCTURE (every file inside src/app is a screen; the file name is the route)
src/app/_layout.js          root: language provider + stack
src/app/(tabs)/_layout.js   bottom tabs
src/app/(tabs)/index.js     Home            (/)
src/app/(tabs)/customers.js Customers       (/customers)
src/app/(tabs)/payments.js  Payments        (/payments)
src/app/customer/new.js     Add customer    (/customer/new)
src/app/customer/[id].js    Customer detail (/customer/1)
src/app/new-order.js        New order       (/new-order?customerId=1)
src/app/order/[id].js       Order detail    (/order/o1)
src/data.js   sample customers and orders
src/i18n.js   English / Urdu words + right-to-left
src/ui.js     shared header, card, button, colors

ADDED IN THIS VERSION
- New order: pick the customer (chips at the top); their saved sizes fill in.
- Payments: "This month's earnings" card (advance + later payments).
- Order detail: "Message customer" button appears when status is Ready (opens the SMS app).

NOT DONE YET (later deliverables)
- Login screen, reminders / notifications, cloud database.
- One garment per customer (later: sizes per garment).
- Save / Edit / Record payment buttons do nothing; nothing is stored.
- A status change is only remembered inside Order Detail.
- Language choice is not remembered after closing the app (needs AsyncStorage).
- Delivery date is a plain text box.

HOW TO ADD A NEW WORD
Add the same key to both "en" and "ur" in src/i18n.js, then use t('key') in a screen.
