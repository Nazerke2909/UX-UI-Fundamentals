# Courier Service Platform — Customer Mobile App

A responsive React implementation of the **Customer Mobile App** from the Courier Service Platform Figma design.

This project implements the customer-facing experience only. The Courier Mobile App and Administrator Dashboard remain documentation-only designs in Figma and are not implemented here.

## Project scope

The app includes all 16 Customer Mobile App screens:

1. Splash screen
2. Login / Sign up
3. Home
4. Create delivery order
5. Pickup address
6. Delivery address
7. Parcel details
8. Delivery time selection
9. Price estimation
10. Payment
11. Order confirmation
12. Live tracking
13. Delivery completed
14. Order history
15. User profile
16. Settings

The primary visual reference is a `390 × 844` mobile frame.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Local CSS with Figma-derived design tokens
- Local Poppins and Inter fonts from `@fontsource`
- In-memory mock state

## Getting started

### Requirements

- Node.js
- npm

### Install dependencies

```powershell
npm install
```

### Start the development server

```powershell
npm run dev
```

The default Vite URL is:

```text
http://localhost:5173
```

To use the host used during browser validation:

```powershell
npm run dev -- --host 127.0.0.1
```

## Available scripts

```powershell
npm run dev
npm run build
npm run lint
npm run preview
```

- `npm run dev` starts the development server.
- `npm run build` runs TypeScript project compilation and creates the production build.
- `npm run lint` runs Oxlint.
- `npm run preview` serves the production build locally.

## Main routes

| Route | Screen |
|---|---|
| `/` | Splash |
| `/auth` | Login / Sign up |
| `/home` | Home |
| `/delivery/new` | Create delivery |
| `/delivery/pickup` | Pickup address |
| `/delivery/dropoff` | Delivery address |
| `/delivery/parcel` | Parcel details |
| `/delivery/time` | Delivery time |
| `/delivery/estimate` | Price estimate |
| `/delivery/payment` | Payment |
| `/delivery/confirmed` | Order confirmation |
| `/delivery/:id/tracking` | Live tracking |
| `/delivery/:id/completed` | Delivery completed |
| `/orders` | Order history |
| `/profile` | User profile |
| `/settings` | Settings |

## Customer journey

```text
Splash
  → Login / Sign up
  → Home
  → Create Delivery
  → Pickup Address
  → Delivery Address
  → Parcel Details
  → Delivery Time
  → Price Estimate
  → Payment
  → Order Confirmation
  → Live Tracking
  → Delivery Completed
```

## Implemented interactions

### Authentication

- Splash navigation to Login / Sign up
- Login/signup tabs
- Demo sign-in and password overlays
- Forgot-password overlay
- Create-account overlay
- Empty-field validation
- Successful login to Home
- Logout to Login

### Booking flow

- Pickup and delivery address selection
- Invalid-address prototype state
- Unit/suite, pickup contact, drop-off instructions and recipient contact
- Parcel category, weight, package size and special instructions
- As-soon-as-possible or scheduled pickup
- Date and pickup-window selection
- Required-field validation
- Back navigation with entered values preserved
- Shared in-memory delivery state

### Price and payment

- Figma price values:
  - Delivery: `$10.50`
  - Service fee: `$2.00`
  - Total: `$12.50`
- Saved card and cash-at-pickup options
- Confirming-order loading state
- Automatic transition to Order Confirmation
- Receipt/order-summary overlay

### Tracking and completion

- Live route, courier, ETA and timeline
- Contact-courier demo overlay
- Tracking-details overlay
- Simulate delivery completion
- Delivery-completed summary
- Five-star rating
- Feedback comment overlay
- Feedback confirmation
- Return to Home

### History, profile and settings

- Delivered/cancelled order history
- Repeat Order navigation
- Saved-address overlay
- Payment-method overlay
- Language selection
- Preferred-language overlay
- Notification switch
- Privacy and support overlays

## Design implementation

The customer interface follows the Figma Customer Mobile App design:

- Primary Graphite: `#171C20`
- Secondary Dark: `#252B30`
- Dark Surface: `#30383D`
- Main Background: `#F5F6F3`
- White: `#FFFFFF`
- Borders: `#E5E7EB`
- Primary Text: `#202522`
- Secondary Text: `#69736D`
- Primary Green: `#4CAF50`
- Mint Green: `#81C784`
- Soft Green: `#E8F5E9`
- Pale Green: `#A7E8BD`

Typography uses:

- Poppins SemiBold for headings and display text
- Inter Regular/SemiBold for body, labels and captions

Figma-derived static assets are stored in:

```text
public/assets/customer/
```

## Project structure

```text
src/
├── components/
│   ├── delivery/
│   ├── mobile/
│   └── ui/
├── pages/
│   └── delivery/
├── state/
├── styles/
├── App.tsx
├── index.css
└── main.tsx
```

- `components/mobile` contains the mobile shell, status bar, app bar, bottom navigation and gesture area.
- `components/ui` contains reusable buttons, fields, dropdowns, choices, tabs, cards, badges, overlays, toast and feedback states.
- `components/delivery` contains shared booking layout and selection components.
- `pages/delivery` contains the delivery-ordering screens.
- `state` contains the shared in-memory delivery state.
- `styles/tokens.css` contains the Figma-derived design tokens.

## Limitations

- No real backend or database
- No real authentication
- No real payment integration
- No real address validation or geocoding
- No live courier location or real tracking updates
- No real notifications, support or messaging
- Booking and preference state resets after a full reload
- Order history and profile data are static mock data
- The language preference is demo-only; the interface remains in English
- No separate tablet or desktop Customer App frames were supplied

## Validation

The project has been checked with:

```powershell
npm run build
npm run lint
```

Browser interaction checks were performed at the primary `390 × 844` mobile reference size.

## Repository status

The project is a Git repository on:

```text
main -> origin/main
```
Figma link: https://www.figma.com/design/BirwSUzROpgzvr9QJmVMrc/Courier-Service-Platform-—-Final-Project?node-id=5-2&p=f&t=brKCwY8AOzdiocaN-0