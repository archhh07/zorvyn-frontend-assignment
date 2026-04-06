# FinanceFlow - Quick Start Guide

Get FinanceFlow running in 2 minutes! 🚀

## Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## First Time Setup

### 1. Explore the Dashboard
- You'll see sample transactions already loaded
- Summary cards show balance, income, expenses
- Charts visualize spending patterns

### 2. Try Admin Mode
- Click the role dropdown in the top-right header
- Select "Admin" to unlock editing features
- Notice the "Add Transaction" button appears

### 3. Add a Transaction
1. Click "Add Transaction" button
2. Fill in the form:
   - **Date**: When it happened
   - **Type**: Income or Expense
   - **Amount**: Dollar amount
   - **Description**: What it was for
   - **Category**: Pick from dropdown (or use "Auto-suggest")
   - **Merchant**: Optional (e.g., store name)
3. Click "Add Transaction"

### 4. Play with Filters
- Use the **Search** box to find transactions
- Use **Category** dropdown to filter
- Use **Type** selector for income/expense only

### 5. Check AI Insights
- Scroll down to see the "AI Spending Coach" section
- See your Financial Health Score
- Read personalized insights about your spending

### 6. Toggle Dark Mode
- Click the moon/sun icon in the top-right
- Dark mode preference is automatically saved

### 7. Export Your Data
- Click the download icon in the header
- Get a JSON file with all your data

---

## Key Features at a Glance

| Feature | How to Use |
|---------|-----------|
| **View Balance** | Check Summary Cards at top |
| **See Spending Trends** | View Balance Trend Chart |
| **Analyze Categories** | Look at Spending Breakdown Chart |
| **Find Transactions** | Use Search box |
| **Filter Data** | Use Category/Type dropdowns |
| **Sort Transactions** | Click Date or Amount column headers |
| **Add Transaction** | (Admin Mode) Click "Add Transaction" button |
| **Edit Transaction** | (Admin Mode) Click edit icon (pencil) |
| **Delete Transaction** | (Admin Mode) Click trash icon |
| **Get Recommendations** | Read AI Spending Coach insights |
| **Dark Mode** | Click moon icon in header |
| **Backup Data** | Click download icon to export |

---

## Common Tasks

### How do I add income?

1. Go to Admin mode
2. Click "Add Transaction"
3. Set **Type** to "Income"
4. Enter amount and description
5. Pick a category like "Salary" or "Freelance"
6. Click "Add Transaction"

### How do I fix a mistake?

1. Go to Admin mode
2. Find the transaction in the table
3. Click the **edit icon (pencil)** on the right
4. Update the details
5. Click "Update Transaction"

### How do I see only expenses?

1. Use the **Type** filter
2. Select "Expenses"
3. Table shows only expense transactions

### How do I analyze a category?

1. Use the **Category** filter
2. Select the category you want
3. Table shows only that category
4. Spending Breakdown chart updates too

### How do I backup my data?

1. Click the **download icon** in the header
2. A JSON file downloads automatically
3. Save it somewhere safe
4. Can import it later (feature coming soon)

---

## Tips for Best Results

✅ **DO:**
- Add transactions as they happen for accurate data
- Use consistent category names
- Add merchant names when possible
- Review insights weekly
- Export data regularly for backup

❌ **DON'T:**
- Use too many custom category names
- Leave amounts empty or zero
- Skip the description field
- Ignore the AI insights

---

## Understanding the Dashboard

### Summary Cards
- **Balance**: Your current money (initial + income - expenses)
- **Income**: Total money coming in
- **Expenses**: Total money going out

### Balance Trend Chart
- Shows how your balance changes day by day
- Green area shows money in the bank
- Use to identify spending spikes

### Spending Breakdown
- Left side: Pie chart of spending by category
- Right side: List of categories with percentages
- Helps identify where money goes

### AI Spending Coach
Shows 3 types of messages:
- 🔴 **Alerts** (Red): High priority items
- 🟡 **Warnings** (Yellow): Things to watch
- 🔵 **Tips** (Blue): Recommendations

### Financial Health Score
- 🟢 **80+**: Excellent (you're crushing it!)
- 🔵 **60-79**: Good (on track)
- 🟡 **40-59**: Below Average (needs work)
- 🔴 **Below 40**: Critical (action needed)

---

## Color Guide

**Transaction Types:**
- 🟢 **Green**: Income (money in)
- 🔴 **Red**: Expenses (money out)

**Importance Levels:**
- 🔴 **Red**: High priority
- 🟡 **Yellow**: Medium priority  
- 🔵 **Blue**: Recommendations
- 🟢 **Green**: Good news

**Categories:**
- Each has its own color
- Colors stay consistent
- Helps quick recognition

---

## Dark Mode

- **Toggle**: Moon/Sun icon in header
- **Auto-saves**: Your preference is remembered
- **Better at Night**: Easier on the eyes
- **Full Support**: All features work the same

---

## Privacy & Security

- ✅ **All data local**: Nothing goes to the cloud
- ✅ **Private**: No accounts, no login needed
- ✅ **Secure**: No third-party access
- ✅ **Backed up**: Export regularly to be safe

---

## Troubleshooting

### Transaction not showing up?

1. Make sure you're in **Admin mode**
2. Check the **filters** at the top
3. Try clicking **"All Categories"** to reset filters
4. Refresh the page

### Can't edit a transaction?

- You need to be in **Admin mode**
- Click the role dropdown and select "Admin"

### Dark mode not working?

- Click the moon icon again (sometimes toggles back to light)
- Try refreshing the page
- Check browser localStorage isn't disabled

### Charts look broken?

- Refresh the page (F5)
- Clear browser cache
- Make sure you have transactions added

---

## Advanced Features

### Auto-Categorize

When adding a transaction:
1. Type description and merchant
2. Click "Auto-suggest" button
3. Category is automatically selected
4. Works based on common merchant names

### Export Data

Your export includes:
- All transactions
- Financial metrics
- The date it was exported

Use for:
- Backup
- Analysis in Excel
- Sharing with others
- Archiving

### Role Switching

**Viewer Mode:**
- ✅ View everything
- ✅ Change theme
- ✅ Filter data
- ✅ Export data
- ❌ No editing

**Admin Mode:**
- ✅ All viewer features
- ✅ Add transactions
- ✅ Edit transactions
- ✅ Delete transactions

---

## Next Steps

1. ✅ Add your real transactions
2. ✅ Read the FEATURES.md for all details
3. ✅ Check the AI insights recommendations
4. ✅ Review your spending patterns
5. ✅ Set a savings goal (from insights)
6. ✅ Export your data regularly

---

## Need More Help?

- **Feature Details**: See [FEATURES.md](./FEATURES.md)
- **Technical Details**: See [README.md](./README.md)
- **Implementation Info**: See [IMPLEMENTATION.md](./IMPLEMENTATION.md)

---

## Ready to Go! 🎉

You now have a powerful, AI-powered financial dashboard. Start tracking your money and getting smart insights!

**Happy money managing!** 💰

---

**Version:** 1.0.0  
**Need Help?** Check the documentation files or open an issue on GitHub
