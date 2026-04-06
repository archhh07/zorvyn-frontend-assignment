# FinanceFlow

A responsive finance dashboard built for the Zorvyn scenario. The app helps users review their financial summary, explore transactions, understand basic spending patterns, and switch between demo roles on the frontend.

## Scenario Coverage

### 1. Dashboard Overview
- Summary cards for total balance, income, and expenses
- Time-based visualization with a balance trend chart
- Categorical visualization with a spending breakdown chart

### 2. Transactions Section
- Dedicated transactions page with:
  - Date
  - Amount
  - Category
  - Type
  - Description and merchant details
- Filtering by category and transaction type
- Search by description or merchant
- Sorting by date and amount

### 3. Basic Role-Based UI
- `Viewer` role can explore the dashboard and transactions in read-only mode
- `Admin` role can add, edit, and delete transactions
- Role switching is available in the navbar through a frontend-only demo control

### 4. Insights Section
- Highest spending category
- Month-over-month comparison
- Savings rate
- Financial health score
- Additional lightweight insights generated from transaction patterns

### 5. State Management
- Zustand is used for:
  - Transactions
  - Filters
  - Selected role
  - Auth demo state
  - Dark mode
- Data is persisted in local storage with Zustand `persist`

### 6. UI and UX
- Responsive layout across desktop, tablet, and mobile
- Empty states for missing expense data or filtered transaction results
- Clean navigation and readable hierarchy
- Dark mode support

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Zustand
- Recharts
- Framer Motion
- Lucide React

## Design Direction

The interface uses a modern-classic visual language:
- Warm neutral light mode
- Rich midnight dark mode with brass highlights
- Serif display type paired with a clean sans-serif body font
- Elevated glass panels and structured editorial spacing

## Running the Project

### Prerequisites
- Node.js 18+
- npm

### Install

```bash
npm install
```

### Start the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Demo Flow

1. Open the landing page
2. Go to `Sign In` or `Get Started`
3. Use any email and password to enter the app
4. Switch the role in the navbar:
   - `Viewer`: read-only experience
   - `Admin`: add, edit, and delete transactions
5. Visit:
   - `/dashboard` for summary, charts, transaction preview, and insights
   - `/transactions` for full transaction management and filtering

## Project Structure

```text
app/
  (app)/
    dashboard/page.tsx
    transactions/page.tsx
  (auth)/
  globals.css
  layout.tsx
components/
  Navbar.tsx
  Sidebar.tsx
  Footer.tsx
  SummaryCards.tsx
  Charts.tsx
  TransactionsTable.tsx
  TransactionModal.tsx
  InsightsSection.tsx
lib/
  store.ts
  insights.ts
```

## State Management Approach

Zustand was chosen because the app needs shared client-side state without backend complexity. It keeps the demo lightweight while still supporting:
- global transaction updates
- role-based UI changes
- persisted filters and preferences
- simple, modular component composition

## Notes

- Role-based behavior is intentionally simulated on the frontend only
- Transactions use mock demo data generated around the current date so charts and monthly comparisons stay meaningful
- Dark mode and transaction state persist in local storage

## Known Repository Issues

Running `npx tsc --noEmit` currently surfaces pre-existing repo issues outside the main dashboard flow, including `components/index.ts`, `lib/types.ts`, and `tailwind.config.ts`. The core dashboard experience implemented for this scenario is independent of those files.
