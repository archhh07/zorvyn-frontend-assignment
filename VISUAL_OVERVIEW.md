# FinanceFlow - Visual Overview

Complete visual guide to the multi-page platform architecture and user flows.

## Application Map

```
┌─────────────────────────────────────────────────────────────┐
│                      FinanceFlow App Map                     │
└─────────────────────────────────────────────────────────────┘

                           LANDING PAGE (/)
                    ┌──────────────────────────┐
                    │  Hero + Features         │
                    │  Testimonials + CTA      │
                    └──────────────┬───────────┘
                                   │
                 ┌─────────────────┼─────────────────┐
                 │                 │                 │
        [Get Started]      [Sign In]          [Learn More]
                 │                 │                 │
                 ▼                 ▼                 ▼
            REGISTER            LOGIN              ABOUT
          /auth/register    /auth/login           /about
                 │                 │                 │
                 └────────┬────────┘                 │
                          │                         │
                          ▼                         │
                    ┌──────────────┐               │
                    │  DASHBOARD   │               │
                    │  /app/       │◄──────────────┘
                    │  dashboard   │
                    └──────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
    ACCOUNTS          TRANSACTIONS      INVESTMENTS
    /accounts         /transactions      /investments
        │                 │                 │
        └─────────────────┼─────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
    ANALYTICS            CARDS          SETTINGS
    /analytics          /cards          /settings
                          │
                          └──────────────┐
                                        │
                        ┌──────────────┐│
                        │ FOOTER LINKS ││
                        └──────────────┘│
                   Privacy │ Terms │ Contact │
                        Cookies │ Security
```

## Route Hierarchy

```
ROOT (/)
│
├── PUBLIC PAGES
│   ├── /                    Landing
│   ├── /about               About
│   ├── /privacy             Privacy
│   ├── /terms               Terms
│   └── /contact             Contact
│
├── AUTH ROUTES (/auth/*)
│   ├── /auth/login          Login Page
│   ├── /auth/register       Register Page
│   └── /auth/forgot-password Password Reset
│
└── PROTECTED ROUTES (/app/*)
    ├── /app/dashboard       Dashboard (Main)
    ├── /app/accounts        Accounts
    ├── /app/transactions    Transactions
    ├── /app/investments     Investments
    ├── /app/analytics       Analytics
    ├── /app/cards           Cards
    └── /app/settings        Settings
```

## Layout Structure

### Every Page Structure

```
┌────────────────────────────────────────────────────────────┐
│                    NAVBAR (Sticky)                         │
│  Logo │ Nav Links │ Theme │ User Menu │ Logout            │
└────────────────────────────────────────────────────────────┘

┌──────────────┐┌────────────────────────────────────────┐
│              ││                                        │
│  SIDEBAR     ││        PAGE CONTENT                    │
│  (Desktop    ││                                        │
│   Visible,   ││        - Headers                       │
│   Mobile     ││        - Cards                         │
│   Drawer)    ││        - Charts                        │
│              ││        - Tables                        │
│              ││        - Forms                         │
│              ││                                        │
└──────────────┘└────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────┐
│                    FOOTER                                  │
│ Brand │ Product │ Company │ Legal │ Contact │ Socials     │
└────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
RootLayout
├── RootProvider (Dark Mode, Hydration)
│   ├── Navbar
│   │   ├── Logo
│   │   ├── NavLinks (conditional)
│   │   ├── DarkModeToggle
│   │   └── UserMenu/AuthButtons
│   │
│   ├── Main Content
│   │   ├── Sidebar (App pages only)
│   │   │   ├── NavItems
│   │   │   └── HelpSection
│   │   │
│   │   └── PageContent
│   │       ├── DashboardComponents (dashboard page)
│   │       │   ├── SummaryCards
│   │       │   ├── Charts
│   │       │   ├── TransactionsTable
│   │       │   └── InsightsSection
│   │       │
│   │       ├── LandingComponents (landing page)
│   │       │   ├── HeroSection
│   │       │   ├── FeaturesGrid
│   │       │   ├── Testimonials
│   │       │   └── CTA
│   │       │
│   │       ├── AuthComponents (auth pages)
│   │       │   ├── LoginForm
│   │       │   ├── RegisterForm
│   │       │   └── ResetForm
│   │       │
│   │       └── PageStubs (accounts, transactions, etc.)
│   │
│   └── Footer
│       ├── BrandSection
│       ├── LinkColumns
│       ├── ContactInfo
│       └── SocialLinks
```

## Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                  USER INTERACTIONS                       │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  ZUSTAND STORE                          │
├─────────────────────────────────────────────────────────┤
│ ├── Auth State (user, isAuthenticated)                  │
│ ├── UI State (sidebarOpen, darkMode)                    │
│ ├── Financial Data (transactions, filters)              │
│ └── User Role (viewer/admin)                            │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              COMPONENT STATE UPDATES                     │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                 RE-RENDER & DISPLAY                      │
└─────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
START
  │
  ▼
Landing Page
  │
  ├─► [Get Started] ──► Register Page ──┐
  │                                      │
  ├─► [Sign In] ───────► Login Page ────┤
  │                                      │
  ├─► [Forgot Password] ► Reset Page ──┤
  │                                      │
  └─► [Explore] (no auth) ─────────────►│
                                        │
                                        ▼
                              Create/Submit Form
                                        │
                                        ▼
                        Set User in Zustand Store
                                        │
                                        ▼
                              localStorage Persist
                                        │
                                        ▼
                              Auto-Redirect to Dashboard
                                        │
                                        ▼
                              Protected Routes Unlocked
                                        │
                                        ▼
                              User in App Pages
                                        │
                                 ┌─────┴─────┐
                                 │           │
                              [Logout] ◄────┘
                                 │
                                 ▼
                           Clear Store & Session
                                 │
                                 ▼
                           Redirect to Landing
```

## Navigation Flow (Mobile)

```
Landing Page
  │
  ▼
┌──────────────────────────────┐
│  NAVBAR (Fixed Top)          │
│  Logo │ Menu │ Auth │ Theme  │
└──────────────────────────────┘
  │
  ├─► [Menu ≡] ──┐
  │               │
  │               ▼
  │        ┌─────────────────────┐
  │        │  SIDEBAR (Drawer)   │
  │        ├─────────────────────┤
  │        │ Dashboard           │
  │        │ Accounts            │
  │        │ Transactions        │
  │        │ Investments         │
  │        │ Analytics           │
  │        │ Cards               │
  │        │ Settings            │
  │        │ Help & Support      │
  │        └─────────────────────┘
  │                │
  │        [Tap Item] ──► Navigate
  │                │
  │        [Swipe/Close] ──► Close Drawer
  │
  └─► [Logo] ──► Back to Landing
  │
  └─► [Footer] ──► Legal Pages
```

## Page States

### Authenticated State
```
┌─────────────────────────┐
│  Protected Route        │
│  /app/dashboard         │
│                         │
│  isAuthenticated = true │
│  user = {...}           │
│                         │
│  SHOW: Full Dashboard   │
│  + Sidebar              │
│  + Logout Option        │
└─────────────────────────┘
```

### Unauthenticated State
```
┌─────────────────────────┐
│  Protected Route        │
│  /app/dashboard         │
│                         │
│  isAuthenticated = false│
│  user = null            │
│                         │
│  REDIRECT: /auth/login  │
└─────────────────────────┘
```

### Public Route State
```
┌─────────────────────────┐
│  Public Route           │
│  /                      │
│  /about                 │
│  /contact               │
│                         │
│  Access: Always         │
│  Show: Auth Links       │
│  SHOW: Landing Content  │
└─────────────────────────┘
```

## Dashboard Layout

```
┌────────────────────────────────────────────────────────┐
│ Header: "Dashboard" + Breadcrumb                        │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│  Summary Cards Grid (3 columns on desktop)             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │
│  │ Balance      │ │ Income       │ │ Expenses     │   │
│  │ $12,345.67   │ │ +$5,000.00   │ │ -$2,156.50   │   │
│  └──────────────┘ └──────────────┘ └──────────────┘   │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│  Charts Section (2 columns)                            │
│  ┌──────────────────┐ ┌──────────────────┐            │
│  │ Balance Trend    │ │ Spending         │            │
│  │ (Area Chart)     │ │ Breakdown        │            │
│  │                  │ │ (Donut Chart)    │            │
│  └──────────────────┘ └──────────────────┘            │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│  Transactions Table                                    │
│  ┌────┬────────┬──────────┬───────┬──────────────┐    │
│  │Date│Description│Amount│Category│Type│Actions│    │
│  ├────┼────────┼──────────┼───────┼──────────────┤    │
│  │... (rows)   ...                               │    │
│  └────┴────────┴──────────┴───────┴──────────────┘    │
│  [Add] [Filter] [Search] [Sort]                      │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│  Insights Section                                      │
│  • Highest Spending: Food & Dining ($450)             │
│  • Monthly Trend: Up 15% from last month              │
│  • Health Score: 78/100                               │
│  • Recommendation: Review entertainment costs         │
└────────────────────────────────────────────────────────┘
```

## Design System Overview

### Color Palette
```
PRIMARY: Deep Ocean Blue (#0F3460)
├── Used for: Main buttons, links, accents
├── Hover: Slightly darker shade
└── Disabled: Reduced opacity

SECONDARY: Vibrant Teal (#16A085)
├── Used for: Secondary actions, highlights
└── Hover: Slightly darker shade

ACCENT: Soft Purple (#A569BD)
├── Used for: Tertiary actions, decorations
└── Hover: Slightly darker shade

CORAL: Alert/Warning (#FF6B6B)
├── Used for: Destructive actions, errors
└── Hover: Slightly darker shade

NEUTRAL: Gray scale
├── Background: White/Off-white/Dark
├── Text: Dark/Light
├── Border: Light gray with opacity
└── Muted: Subtle gray text
```

### Typography
```
HEADINGS (Poppins)
├── h1: 48px, Bold (800)
├── h2: 36px, Bold (700)
├── h3: 24px, SemiBold (600)
└── h4: 18px, Medium (500)

BODY (Inter)
├── Default: 16px, Regular (400)
├── Small: 14px, Regular (400)
├── Label: 12px, Medium (500)
└── Code: 14px, Mono
```

### Components
```
BUTTONS
├── Primary: Blue gradient with white text
├── Secondary: Light background with text
├── Tertiary: Glass effect
└── Destructive: Red background

CARDS
├── Glass effect with backdrop blur
├── Border: 1px light border
├── Rounded: 12-16px
├── Padding: 16-24px

INPUTS
├── Glass effect
├── Border: Light gray
├── Focus: Blue ring
├── Rounded: 8px
└── Padding: 10px 12px

TABLES
├── Glass background
├── Hover rows
├── Sorting indicators
└── Action buttons
```

## Responsive Breakpoints

```
MOBILE          TABLET              DESKTOP
< 768px         768px - 1024px      > 1024px

Single Col      2 Columns           Multi-Col
Full Width      Medium              Optimized
Stack Items     Sidebar             Sidebar Fixed
Drawer Menu     Collapsible         Always Visible
Center Align    Balanced            Full Width
Font: 14-16px   Font: 16px          Font: 16-18px
Padding: 12px   Padding: 16px       Padding: 24px
No Hover        Hover Effects       Hover Effects
Touch Targets   Medium Size         Full Size
```

## User Journey

```
First Time Visitor
│
├─► Lands on / (Landing)
├─► Reads features
├─► Sees testimonials
├─► Clicks "Get Started"
├─► Goes to /auth/register
├─► Fills registration form
├─► Creates account
├─► Auto-redirected to /app/dashboard
├─► Explores dashboard
├─► Switches between pages
├─► Toggles dark mode
└─► Bookmarks app

Returning Visitor
│
├─► Navigates to /auth/login
├─► Enters credentials
├─► Auto-redirected to /app/dashboard
├─► Uses app features
├─► Checks insights
├─► Manages transactions
├─► Explores other pages
└─► Logs out when done

Mobile User
│
├─► Visits on mobile
├─► Sees responsive layout
├─► Clicks hamburger menu
├─► Sidebar opens as drawer
├─► Navigates between pages
├─► Form is mobile-optimized
├─► Touches work well
└─► Closes sidebar on selection
```

## Performance Metrics

```
LIGHTHOUSE SCORES (Target)
├── Performance: 95+
├── Accessibility: 95+
├── Best Practices: 95+
└── SEO: 100

LOAD TIMES
├── First Contentful Paint: < 1.5s
├── Largest Contentful Paint: < 2.5s
├── Cumulative Layout Shift: < 0.1
└── Time to Interactive: < 3.5s

ANIMATIONS
├── Frame Rate: 60fps
├── Transition Duration: 0.3-0.5s
├── Easing: cubic-bezier
└── GPU Acceleration: Enabled
```

---

This visual overview provides a complete picture of the FinanceFlow platform architecture, user flows, and design system.
