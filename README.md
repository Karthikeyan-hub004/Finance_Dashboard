# Finance Dashboard UI

## Overview
This project is a comprehensive Finance Dashboard UI built using React and Tailwind CSS. It allows users to view financial summaries, manage transactions, analyze spending patterns, and gain financial insights. Role-based UI is implemented to simulate Admin and Viewer access levels.

## Features
- ✅ Dashboard summary (Total Balance, Income, Expenses)
- ✅ Balance trend line chart (showing balance over time)
- ✅ Spending category pie chart (visual expense breakdown)
- ✅ Transactions table with search and filter functionality
- ✅ Role-based UI (Admin / Viewer permissions)
  - **Viewer**: Can only view transactions and insights
  - **Admin**: Can add, view, and delete transactions
- ✅ Insights section (spending analysis and savings calculation)
- ✅ Responsive design (works on desktop, tablet, and mobile)
- ✅ Local storage data persistence (saves transactions automatically)
- ✅ Transaction sorting (by date or amount)
- ✅ Add Transaction modal (for admin users)
- ✅ Delete Transaction confirmation (for admin users)

## Tech Stack
- **Frontend Framework**: React.js 18.2
- **Styling**: Tailwind CSS 3.3
- **Charts**: Recharts 2.10
- **Build Tool**: Vite 5.0
- **State Management**: Context API
- **Data Persistence**: LocalStorage

## Project Structure
```
finance-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── SummaryCard.jsx          # Summary cards (Balance, Income, Expenses)
│   │   ├── BalanceChart.jsx         # Line chart for balance over time
│   │   ├── ExpenseChart.jsx         # Pie chart for spending by category
│   │   ├── TransactionTable.jsx     # Table with sorting and filtering
│   │   ├── Filters.jsx              # Category and search filters
│   │   ├── RoleSwitcher.jsx         # Role selection and Add Transaction button
│   │   └── Insights.jsx             # Financial insights section
│   │
│   ├── context/
│   │   └── FinanceContext.jsx       # Context API for state management
│   │
│   ├── data/
│   │   └── mockData.js              # Sample transaction data
│   │
│   ├── pages/
│   │   └── Dashboard.jsx            # Main dashboard page
│   │
│   ├── App.jsx                      # Root component
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── README.md
```

## How to Run

### Prerequisites
- Node.js 14+ and npm (or yarn/pnpm)

### Installation & Setup
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to project directory**
   ```bash
   cd finance-dashboard
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## How to Use the Dashboard

### 1. **View Financial Summary**
   - See your total balance, income, and expenses in the summary cards at the top

### 2. **Analyze Charts**
   - **Balance Chart**: Visualize how your balance changes over time
   - **Spending Chart**: See which categories you spend the most on

### 3. **Filter Transactions**
   - Use the category dropdown to filter by specific spending categories
   - Use the search box to find transactions by category or type

### 4. **Sort Transactions**
   - Click on "Date" or "Amount" column headers to sort transactions
   - Click again to reverse sort order

### 5. **Role-Based Access**
   - **Switch Role**: Use the dropdown in the top section to toggle between "Viewer" and "Admin"
   - **Viewer Mode**: Only view transactions and insights
   - **Admin Mode**: 
     - Click "Add Transaction" button to add new transactions
     - Click "Delete" button to remove transactions

### 6. **Add Transaction (Admin Only)**
   - Click "+ Add Transaction" button
   - Fill in the date, amount, category, and type (income/expense)
   - Click "Add Transaction" to save

### 7. **View Insights**
   - See your top spending category
   - View total transactions, income, expenses, and savings
   - Track your financial health at a glance

## Data Persistence
- All transactions are automatically saved to browser's localStorage
- Switching roles is also saved to localStorage
- Data persists even after closing the browser

## Role Simulation

### Viewer Mode
- ✓ Access to all

: dashboard features
- ✓ Can view all transactions
- ✗ Cannot add or delete transactions

### Admin Mode
- ✓ Full access to all features
- ✓ Can add new transactions
- ✓ Can delete existing transactions
- ✓ Can view all analytics and insights

## Mock Data
The dashboard comes pre-loaded with sample transactions:
- Start date: March 1, 2026
- Various income sources (Salary, Freelance)
- Various expense categories (Food, Transport, Entertainment, Shopping, Utilities)

## Future Improvements
- Backend integration for real data storage
- User authentication and login
- Multi-user support
- Export transactions to CSV/PDF
- Dark mode toggle
- Monthly and yearly reports
- Invoice generation
- Budget tracking and alerts
- Recurring transactions
- Bill reminders
- Analytics dashboard with advanced insights

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance
- Optimized re-renders with React Context
- Responsive design for all screen sizes
- Fast loading times with Vite

## Code Quality
- Clean, modular component structure
- Reusable components
- Context API for efficient state management
- Proper separation of concerns
- Well-commented code

## Accessibility
- Semantic HTML structure
- Clear button labels and descriptions
- Keyboard navigation support
- Responsive design for mobile users

## License
This project is open source and available under the MIT License.

## Author
Finance Dashboard UI v1.0

## Support
For issues, questions, or suggestions, please create an issue in the repository.
