# VIHITHA Couture | Premium Indian Ethnic Wear Resell Store (India to USA)

VIHITHA is a premium, high-aesthetic e-commerce web application that resells handcrafted, luxury Indian traditional garments (Sarees, Lehengas, Kurtas, Sherwanis, and kids festive wear) to fashion lovers in the United States. 

The application is built using a modern **Single Page Application (SPA)** architecture using only vanilla **HTML5**, **CSS3**, and **JavaScript (ES6)**. It runs completely client-side, requiring no external bundlers, package installations, or active network connections. All state, accounts, orders, returns, and inventory updates are fully persistent using the browser's `localStorage` engine.

---

## 🌟 Key Features

### 🛍️ Customer Experience Portal
1. **Curated Homepage**: Contains a premium visual hero slider, category portals, shopping value highlights, and a trending section.
2. **Interactive Shop Pages**: Segmented collections for Women, Men, and Kids.
3. **Advanced Product Filters**: Dynamic sorting by price (low to high, high to low) and filtering by fabric material (Silk, Georgette, Velvet, Khadi, Cotton).
4. **Live Product Search**: Type-ahead search with real-time drop-down visual suggestions. Supports custom query page results.
5. **Dynamic Modals**: Quick View details overlay, size picker, fabric detail grids, and express shipping guidelines.
6. **Cart & Wishlist Drawers**: Slide-out drawers to quickly edit favorites or modify cart items. Counts update on global headers immediately.
7. **Secure Checkout Simulation**: Full delivery details form combined with a visual credit card payment simulator.
8. **Returns Center**: Self-service returns portal allowing customers to select items from an active order, specify reasons, and claim local USA return shipments.
9. **Support Page**: Clean interactive Contact Us page.

### ⚙️ Store Administration Panel
1. **Secure Admin Gate**: Protected route requiring credential authorization.
2. **Analytics Dashboard**: Dynamic KPI widgets tracking Revenue, Completed Orders, Pending Returns, and Registered Customers.
3. **Interactive Charts**: Responsive SVG sales charts generated in JavaScript showing weekly trends.
4. **Product CRUD Manager**: Fully functional forms to Add, Edit, or Delete couture items. Changes reflect on the customer store catalog immediately.
5. **Orders Tracker**: Real-time order log table showing buyer details, delivery addresses, line items, and a status dropdown (Pending, Shipped, Delivered, Cancelled) that updates user histories.
6. **Returns Approval Center**: Management table showing filed return claims, order references, reasons, and Approve/Decline buttons (approvals auto-issue refunds).
7. **Customer Database**: Summary list of registered customer accounts and their purchase counts.

---

## 🔑 Login & Testing Credentials

We have pre-configured test accounts to demonstrate workflows:

| Role | Username / Email | Password | Description |
|---|---|---|---|
| **Administrator** | `admin` | `admin123` | Access to the store control panel |
| **Customer** | `user@domain.com` | `user123` | Customer profile with pre-filled mock credentials |
| **Guest** | *None* | *None* | Click "Register" in the profile tab to create custom profiles |

---

## 🚀 How to Run the App

Since it is built on native browser standards, you can launch the store using any of the options below:

### Option 1: Double-Click (Offline)
1. Navigate to the `/Applications/Odysseus/VIHITHA_WEBSITE` folder.
2. Double-click the `index.html` file. It will open and run in your default web browser instantly.

### Option 2: Python Local Server
If you prefer running it over a local port:
```bash
# In the project directory
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: Node.js Serve CLI
```bash
npx serve
```
Then open the port displayed in your terminal.

---

## 🎨 Design Theme Specs
- **Background**: Deep Charcoal Black (`#0D0E12`)
- **Card Accents**: Sleek Dark Cardboard (`#181A20`)
- **Accent Highlight**: Rich Champagne Gold (`#D4AF37`)
- **Typography**: Heading Serif: *Playfair Display* | Body Sans: *Plus Jakarta Sans*
- **Aesthetic**: Translucent Glassmorphism, smooth CSS transitions, linear gradients, and responsive grids.
