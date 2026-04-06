# Navigation Guide - FinanceFlow Multi-Page Platform

Quick reference for navigating and using the FinanceFlow platform.

## Main Navigation

### From Landing Page (`/`)
```
Landing → [Get Started] → Register → Dashboard
         ↓
         [Sign In] → Login → Dashboard
         ↓
         [About] → About Page
         ↓
         [Footer Links] → Privacy/Terms/Contact
```

### From App Pages
```
Dashboard/App Page
├── [Logo] → Back to Landing
├── [Navbar Links] → Dashboard, Accounts, Transactions, Analytics
├── [Sidebar] → Full navigation menu
├── [User Menu] → Logout
└── [Footer Links] → Company info, Privacy, Terms, Contact
```

## Route Map

### Public Routes (No Authentication Required)
```
GET  /                          # Landing page
GET  /about                     # About page
GET  /privacy                   # Privacy policy
GET  /terms                     # Terms of service
GET  /contact                   # Contact page
```

### Auth Routes (Use Before Login)
```
GET  /auth/login                # Login page
GET  /auth/register             # Registration page
GET  /auth/forgot-password      # Password recovery
```

### Protected Routes (Require Authentication)
```
GET  /app/dashboard             # Main dashboard
GET  /app/accounts              # Accounts page
GET  /app/transactions          # Transactions page
GET  /app/investments           # Investments page
GET  /app/analytics             # Analytics page
GET  /app/cards                 # Cards page
GET  /app/settings              # Settings page
```

## Quick Navigation Links

### Navbar (Top Bar)
- **Logo** - Always returns to landing page or dashboard
- **Navigation Items** (shown when authenticated) - Dashboard, Accounts, Transactions, Analytics
- **Dark Mode Toggle** - Sun/Moon icon
- **Sign In/Out** - Authenticate or logout

### Sidebar (Left Menu - App Pages Only)
- **Dashboard** - Main overview page
- **Accounts** - Manage financial accounts
- **Transactions** - View all transactions
- **Investments** - Investment portfolio
- **Analytics** - Data analytics
- **Cards** - Manage cards
- **Settings** - Account settings
- **Help & Support** - Get help

### Footer (Bottom)
- **Product Links** - Dashboard, Analytics, Cards, Investments
- **Company Links** - About, Blog, Careers, Contact
- **Legal Links** - Privacy, Terms, Security, Cookies
- **Contact Info** - Email, Phone, Address
- **Social Media** - Facebook, Twitter, Instagram, LinkedIn

## Keyboard Navigation

### Global Shortcuts
- `Tab` - Move between elements
- `Enter` - Activate buttons/links
- `Esc` - Close modals/dropdowns

### Form Navigation
- `Tab` - Next field
- `Shift + Tab` - Previous field
- `Enter` - Submit form

## User Flows

### Sign Up Flow
```
1. Click "Get Started" on landing page
2. Fill in registration form (Name, Email, Password)
3. Accept terms & conditions
4. Click "Create Account"
5. Auto-redirect to dashboard
```

### Login Flow
```
1. Click "Sign In" on landing page
2. Enter email & password
3. Click "Sign In"
4. Auto-redirect to dashboard
```

### Forgot Password Flow
```
1. Click "Forgot Password" on login page
2. Enter email address
3. Click "Send Reset Link"
4. See confirmation message
5. Check email for reset link
```

### Dashboard Access Flow
```
1. Authenticated user at /
2. Auto-redirect to /app/dashboard
3. See full dashboard with charts & insights
4. Access other pages via navbar/sidebar
```

### Logout Flow
```
1. Click logout button (in navbar)
2. Auto-redirect to landing page
3. Session cleared
4. Login required to access app pages
```

## Mobile Navigation

### Responsive Behavior
- **Below 768px**: Sidebar becomes collapsible drawer
- **Hamburger Menu**: Toggle sidebar on mobile
- **Full Width**: Content expands on small screens
- **Touch Friendly**: Larger tap targets

### Mobile Navigation Steps
```
1. On app page, click hamburger menu (≡) in navbar
2. Sidebar slides in from left
3. Tap menu item to navigate
4. Sidebar auto-closes after selection
5. Click hamburger to manually close
```

## Common Navigation Patterns

### Navigating Between Dashboard Sections
```
Dashboard (Home)
    ↓
[Navbar] Dashboard → Accounts → Transactions → Analytics
    ↓
[Sidebar] Same items with icons
    ↓
Click any item to navigate
```

### Going Back
```
Current Page
    ↓
[Back Arrow/Link] or
[Browser Back Button] or
[Logo to Home]
```

### Accessing Settings
```
Dashboard
    ↓
[Sidebar] → Settings
    ↓
Or [User Menu] → Settings
```

### Logging Out
```
Any App Page
    ↓
[Navbar] User Area → [Logout Button]
    ↓
Auto-redirect to landing page
```

## Navigation Components Behavior

### Navbar
- **Fixed Position**: Always visible at top
- **Responsive**: Hides nav links on mobile
- **Sticky**: Stays in view while scrolling
- **Contains**: Logo, nav links, user menu, toggles

### Sidebar
- **Desktop**: Always visible on left (collapsible)
- **Mobile**: Hidden drawer (toggle with menu button)
- **Active State**: Current page highlighted
- **Auto-Close**: Closes on mobile when item clicked
- **Smooth Animation**: Slides in/out

### Footer
- **Always Visible**: Bottom of every page
- **Multiple Columns**: Brand, Product, Company, Legal, Contact
- **Responsive**: Stacks on mobile
- **Contains**: Links, contact info, social media

## Direct URL Navigation

You can navigate directly by URL:

### Go to Landing
```
https://yoursite.com/
```

### Go to Dashboard
```
https://yoursite.com/app/dashboard
```

### Go to Login
```
https://yoursite.com/auth/login
```

### Go to About
```
https://yoursite.com/about
```

## Navigation State

### Sidebar Open/Closed
- **Desktop**: Sidebar always visible (toggle with button)
- **Mobile**: Sidebar hidden by default (drawer on open)
- **Stored**: State persists in localStorage

### Dark Mode
- **Toggle**: Click Sun/Moon in navbar
- **Persists**: Dark mode preference saved
- **Applies Globally**: All pages affected

### Active Page Indicator
- **Sidebar**: Blue highlight on current page
- **Navbar**: Subtle background on current link
- **Visual Cue**: Know where you are

## Tips & Tricks

### Quick Access
- Bookmark `/app/dashboard` to go directly to dashboard
- Use navbar links for quick section switching
- Sidebar auto-closes on mobile for space

### Mobile Optimization
- Double-tap to zoom if needed
- Swipe sidebar closed
- Use landscape for better charts view

### Accessibility
- All components keyboard navigable
- Screen reader friendly
- Focus visible on all interactive elements
- ARIA labels on buttons

## Troubleshooting Navigation

### Page Not Loading
1. Check URL is correct
2. Verify you're authenticated (for app pages)
3. Try refreshing page
4. Check browser console for errors

### Sidebar Not Opening
1. Ensure you're on mobile/tablet
2. Click hamburger menu button
3. Check sidebar toggle in navbar

### Dark Mode Not Changing
1. Click sun/moon icon in navbar
2. Check localStorage is enabled
3. Refresh page to see changes

### Links Not Working
1. Check URL spelling
2. Ensure you're authenticated
3. Try browser back button
4. Check network tab for errors

## Navigation Best Practices

### For Users
1. Use navbar for main sections
2. Use sidebar for detailed navigation
3. Use footer for legal/company info
4. Bookmark frequently used pages
5. Use keyboard shortcuts when possible

### For Developers
1. Keep navigation consistent across pages
2. Always show current page indicator
3. Test mobile/tablet responsiveness
4. Use semantic HTML for navigation
5. Ensure keyboard accessibility
6. Add breadcrumb trails for deep pages
7. Implement 404 fallback
8. Test all navigation links

## Navigation Hierarchy

```
Root (/)
├── Public Pages
│   ├── /about
│   ├── /privacy
│   ├── /terms
│   └── /contact
├── Auth Pages
│   ├── /auth/login
│   ├── /auth/register
│   └── /auth/forgot-password
└── Protected Pages (requires auth)
    └── /app/
        ├── /dashboard
        ├── /accounts
        ├── /transactions
        ├── /investments
        ├── /analytics
        ├── /cards
        └── /settings
```

## Future Navigation Features

- Breadcrumb navigation
- Recent pages history
- Favorites/bookmarks
- Search navigation
- Command palette (Cmd+K)
- Mobile bottom navigation
- Nested page hierarchy
