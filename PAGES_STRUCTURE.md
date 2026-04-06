# Multi-Page FinanceFlow Architecture

Complete guide to the multi-page fintech platform structure, components, and routing.

## Project Structure

```
app/
├── (root)
│   ├── page.tsx                 # Landing page (public)
│   ├── layout.tsx              # Root layout with providers
│   ├── about/page.tsx          # About page
│   ├── privacy/page.tsx        # Privacy policy
│   ├── terms/page.tsx          # Terms of service
│   └── contact/page.tsx        # Contact page
├── (auth)/                      # Auth route group
│   ├── layout.tsx              # Auth layout
│   ├── login/page.tsx          # Login page
│   ├── register/page.tsx       # Register page
│   └── forgot-password/page.tsx # Password reset
└── (app)/                       # Protected routes
    ├── layout.tsx              # App wrapper layout
    ├── dashboard/page.tsx      # Main dashboard
    ├── accounts/page.tsx       # Accounts management
    ├── transactions/page.tsx   # Transactions view
    ├── investments/page.tsx    # Investments page
    ├── analytics/page.tsx      # Analytics page
    ├── cards/page.tsx          # Cards management
    └── settings/page.tsx       # Settings page

components/
├── RootProvider.tsx            # Provider wrapper (dark mode, hydration)
├── Navbar.tsx                  # Main navigation bar (rounded, glassmorphism)
├── Sidebar.tsx                 # Collapsible sidebar (app pages)
├── Footer.tsx                  # Footer (all pages)
├── SummaryCards.tsx            # Dashboard summary cards
├── Charts.tsx                  # Dashboard charts
├── TransactionsTable.tsx       # Transactions table
├── InsightsSection.tsx         # AI insights section
├── TransactionModal.tsx        # Add/edit transaction modal
└── LoadingShimmer.tsx          # Loading state shimmer

lib/
├── store.ts                    # Zustand state management
├── insights.ts                 # AI insights utilities
└── types.ts                    # TypeScript types
```

## Page Descriptions

### Public Pages

#### Landing Page (`/`)
- Hero section with CTA buttons
- Features showcase
- Testimonials section
- Statistics
- Call-to-action for signup
- Responsive design
- Navigation to login/register

#### About Page (`/about`)
- Company mission and values
- Team information
- Call-to-action

#### Privacy Policy (`/privacy`)
- Privacy policy details
- Data collection and usage information
- Legal compliance

#### Terms of Service (`/terms`)
- Terms and conditions
- User agreement
- Legal information

#### Contact Page (`/contact`)
- Contact form
- Contact information
- Business hours
- Location map integration (optional)

### Authentication Pages (Route Group: `(auth)`)

#### Login Page (`/auth/login`)
- Email/password login
- "Remember me" checkbox
- Forgot password link
- Social login buttons (optional)
- Register link
- Demo credentials display
- Beautiful form with icons
- Loading states

#### Register Page (`/auth/register`)
- Full name input
- Email input
- Password input with strength indicator
- Confirm password input
- Terms acceptance checkbox
- Sign in link
- Form validation
- Error handling

#### Forgot Password Page (`/auth/forgot-password`)
- Email input
- Send reset link button
- Success state with confirmation message
- Back to login link

### Protected App Pages (Route Group: `(app)`)

All app pages are protected - redirects to login if not authenticated.

#### Dashboard (`/app/dashboard`)
- Summary cards (Balance, Income, Expenses)
- Balance trend chart (area chart)
- Spending breakdown (donut chart)
- Transactions table with:
  - Search functionality
  - Filtering by category/type
  - Sorting options
  - Add/edit/delete transaction buttons
- AI insights section:
  - Highest spending category
  - Monthly comparison
  - Financial observations
  - Health score
- Transaction modal for add/edit

#### Accounts (`/app/accounts`)
- Stub page for account management
- Placeholder for future implementation

#### Transactions (`/app/transactions`)
- Stub page for detailed transaction management
- Placeholder for future implementation

#### Investments (`/app/investments`)
- Stub page for investment tracking
- Placeholder for future implementation

#### Analytics (`/app/analytics`)
- Stub page for advanced analytics
- Placeholder for future implementation

#### Cards (`/app/cards`)
- Stub page for card management
- Placeholder for future implementation

#### Settings (`/app/settings`)
- Stub page for user settings
- Placeholder for future implementation

## Navigation Components

### Navbar
- Fixed position at top (sticky)
- Rounded corners with glassmorphism
- Logo with branding
- Navigation links (visible when authenticated)
- Dark mode toggle
- Authentication status
- User info display
- Logout button
- Mobile menu toggle
- Responsive design

### Sidebar
- Collapsible on desktop (smooth animation)
- Hidden on mobile (drawer on top)
- Navigation items:
  - Dashboard
  - Accounts
  - Transactions
  - Investments
  - Analytics
  - Cards
  - Settings
- Active page indicator
- Help & support link
- View mode indicator
- Smooth transitions

### Footer
- Multi-column layout
- Brand information
- Product links
- Company links
- Legal links
- Contact information
- Social media links
- Copyright notice
- All pages except auth pages

## Design System

### Color Palette
- **Primary**: Deep Ocean Blue (#0F3460)
- **Secondary**: Vibrant Teal (#16A085)
- **Accent**: Soft Purple (#A569BD)
- **Coral**: Accent color (#FF6B6B)
- **Background**: Light/Dark with glassmorphism

### Styling Features
- **Glassmorphism**: Glass effect with backdrop blur
- **Rounded Corners**: 12px for navbar/footer, 8px for sidebar items
- **Gradients**: Premium gradient combinations
- **Shadows**: Subtle shadows for depth
- **Animations**: Smooth 0.3-0.5s transitions
- **Typography**: Poppins + Inter fonts

### Dark Mode
- Full dark mode support
- Toggle in navbar
- Stored in Zustand store
- Applied globally via RootProvider
- Automatic color scheme detection

## State Management (Zustand)

### User Authentication
```typescript
- user: User | null
- isAuthenticated: boolean
- login(email, password)
- logout()
- setUser(user)
```

### UI State
```typescript
- sidebarOpen: boolean
- toggleSidebar()
- setSidebarOpen(open)
- darkMode: boolean
- toggleDarkMode()
```

### Financial Data
```typescript
- transactions: Transaction[]
- addTransaction(transaction)
- updateTransaction(id, data)
- deleteTransaction(id)
- filters: FilterState
- setSearchTerm()
- setSelectedCategory()
- setDateRange()
- setTransactionType()
```

### User Role
```typescript
- userRole: 'viewer' | 'admin'
- setUserRole(role)
```

## Authentication Flow

1. **Landing Page** → User clicks "Get Started" or "Sign In"
2. **Register Page** → New user creates account (mock auth)
3. **Login Page** → Existing user logs in
4. **Dashboard** → User redirected to protected app pages
5. **Logout** → User redirected to landing page

### Mock Authentication
- Accepts any email/password combination
- Creates mock user in Zustand store
- Persists in localStorage
- Provides demo credentials on login page

## Responsive Design

- **Mobile**: < 768px
  - Hamburger menu (sidebar drawer)
  - Full-width navigation
  - Single column layouts
  
- **Tablet**: 768px - 1024px
  - Collapsible sidebar
  - Two column layouts
  
- **Desktop**: > 1024px
  - Sidebar always visible
  - Multi-column layouts
  - Full feature set

## Performance Optimizations

- Lazy loading of components
- Optimized images
- Code splitting by route
- Dynamic imports where needed
- Shimmer loading states
- CSS-in-JS for critical styles

## Accessibility

- Semantic HTML
- ARIA labels and roles
- Keyboard navigation
- Focus management
- Color contrast compliance
- Screen reader support
- Alt text for images

## Future Enhancements

- Real backend integration
- User authentication with sessions
- Database persistence
- Email notifications
- Advanced analytics
- Investment tracking
- Card management
- Subscription plans
- Mobile app
- API integrations
