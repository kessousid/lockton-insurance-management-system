# Lockton Insurance Management System (LIMS)

A modern, feature-rich insurance broker dashboard and client portal built with React, designed for managing policies, claims, quotes, and analytics.

![Dashboard Preview](https://img.shields.io/badge/React-18.3-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite) ![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Features

### 📊 Broker Dashboard
- **KPI Overview**: Real-time metrics for written premium, active clients, and pending renewals
- **Revenue Analytics**: Interactive charts with time period switching (6 months ↔ YTD)
- **AI-Powered Insights**: Smart recommendations for risk management, upsell opportunities, and renewal reminders
- **Quote Management**: Streamlined quote creation with form validation and tracking

### 👥 Client Portal
- **Policy Management**: View detailed policy information and download Certificates of Insurance (COI)
- **Claims Tracking**: Interactive claim timeline showing progress from filing to resolution
- **Quote Tracking**: Monitor submitted quote requests with status and timestamps
- **Search & Filters**: Quickly find policies, claims, or quotes

### 📈 Analytics & Reporting
- **Regional Analytics**: Switch between Global, North America, Middle East (GCC), and Europe views
- **Premium Distribution**: Visual breakdown of premium by insurance line
- **Carrier Performance**: Top carriers ranked by gross written premium (GWP)
- **Dynamic Data**: Charts update in real-time when switching regions

### ⚙️ Additional Features
- **Settings Panel**: Customize appearance, notifications, currency, and language preferences
- **Responsive Design**: Optimized for desktop and tablet viewing
- **Modern UI/UX**: Clean, professional interface with smooth animations

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm installed
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone https://github.com/kessousid/lockton-insurance-management-system.git

# Navigate to project directory
cd lockton-insurance-management-system

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173/` (or the next available port).

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder ready for deployment.

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 7.3
- **Routing**: React Router 7.1
- **Charts**: Recharts 2.15
- **Icons**: Lucide React 0.469
- **Styling**: Vanilla CSS with CSS Variables
- **State Management**: React Context API

## 📂 Project Structure

```
lims-app/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Modal.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── ...
│   ├── pages/           # Main page components
│   │   ├── BrokerDashboard.jsx
│   │   ├── ClientPortal.jsx
│   │   └── Analytics.jsx
│   ├── context/         # React Context providers
│   │   └── QuoteContext.jsx
│   ├── data/            # Mock data and constants
│   │   └── mockData.js
│   ├── index.css        # Global styles
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```

## 🎨 Design Philosophy

- **Professional**: Corporate-grade UI with Lockton branding colors (#002B49 navy, #C5A069 gold)
- **Intuitive**: Clear navigation and consistent component patterns
- **Responsive**: Adapts to different screen sizes
- **Accessible**: Semantic HTML and keyboard navigation support

## 🔄 Data Flow

Currently uses **mock data** (`src/data/mockData.js`). To connect to a real backend:

1. Replace mock data imports with API calls
2. Add environment variables for API endpoints
3. Implement authentication/authorization
4. Update state management if needed

## 📝 Key Components

| Component | Purpose |
|-----------|---------|
| `BrokerDashboard` | Main dashboard with KPIs and insights |
| `ClientPortal` | Client-facing view for policies and claims |
| `Analytics` | Regional analytics with dynamic charts |
| `NewQuoteModal` | Quote creation form |
| `InsightDetailModal` | AI insight detail viewer |
| `ClaimDetailModal` | Claim timeline and details |
| `PolicyDetailModal` | Policy details and COI download |

## 🤝 Contributing

This is a demonstration project. Feel free to fork, modify, and use for your own purposes.

## 📄 License

MIT License - feel free to use this project for commercial or personal use.

## 👤 Author

**Keshav** ([@kessousid](https://github.com/kessousid))

---

**Built with** ❤️ **using React + Vite**
