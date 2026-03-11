# 🌿 Sustainable Commerce Frontend

A modern, eco-friendly SaaS dashboard built to manage AI-driven product catalogs, support conversations, B2B proposals, and overall sustainability impact metrics.

## 🚀 Tech Stack

*   **Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Customized for an eco-friendly SaaS aesthetic)
*   **Routing:** [React Router DOM v6](https://reactrouter.com/)
*   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) (Global state) + [React Query](https://tanstack.com/query/latest) (Server state handling)
*   **Data Fetching:** [Axios](https://axios-http.com/)
*   **Charts & Visualization:** [Recharts](https://recharts.org/)
*   **Icons:** [Lucide React](https://lucide.dev/)

## 📁 Project Structure

```
Frontend/
├── public/                 # Static assets
├── src/                    # Source code
│   ├── components/         # Reusable UI components (Sidebar, Topbar, StatCard, etc.)
│   │   ├── logs/           # AI Logs specific components
│   │   ├── support/        # Telegram support specific components
│   │   └── ui/             # Generic, lower-level UI atoms (buttons, inputs)
│   ├── hooks/              # Custom React hooks
│   ├── layouts/            # Layout wrappers (e.g., DashboardLayout)
│   ├── pages/              # Main page views
│   │   ├── DashboardPage.jsx       # Overview, charts, and metrics
│   │   ├── ProductCategoryPage.jsx # AI product categorization
│   │   ├── B2BProposalPage.jsx     # AI B2B proposal generation
│   │   ├── TelegramMonitorPage.jsx # Support & conversation tracking
│   │   └── AiLogsPage.jsx          # AI usage and error monitoring
│   ├── services/           # Axios instance and API service functions (api.js)
│   ├── store/              # Zustand state stores
│   ├── styles/             # Global CSS and Tailwind directives (index.css)
│   └── utils/              # Helper functions, formatters, constants
├── .env                    # Environment variables
├── vite.config.js          # Vite configuration
└── tailwind.config.js      # Tailwind configuration and theme customization
```

## ✨ Key Features

1.  **Dashboard Hub:**
    Visualize key metrics (AI proposals, products processed, escalated support issues) with aesthetic charts built with Recharts.
2.  **Product Categorization (AI):**
    Allows users to input product details and uses AI to generate structured SaaS-focused product catalog metadata, sustainability tags, and SEO insights.
3.  **B2B Proposal Generator:**
    Generate professional, customized B2B proposals via AI with budget breakdowns, features, and environmental impact cards.
4.  **Telegram Support Monitor:**
    Track and manage customer support conversations, identifying escalated issues real-time.
5.  **AI Logs Monitoring:**
    Centralized logging dashboard to oversee AI module usage, track fallback mechanisms (e.g., GPT-4o-mini fallbacks), and monitor rate limits.

## 🛠️ Getting Started

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm or yarn

### Installation

1.  **Clone the repository** (or navigate to the Frontend directory):
    ```bash
    cd Frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure Environment Variables:**
    Ensure you have an `.env` file in the root of the `Frontend` directory with the appropriate backend API URL:
    ```env
    VITE_API_URL=http://localhost:3000/api
    ```
4.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    The app will be running at `http://localhost:5173`.

### Build for Production

To create an optimized production build:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

## 🎨 Design System & Aesthetics
This project follows a strict eco-friendly tech design system:
- **Colors:** Earthy tones, varying shades of green, combined with clean, stark whites and soft grays for a premium SaaS feel.
- **Components:** Neumorphic touches, subtle glassmorphism (`backdrop-blur`), soft shadows, and rounded corners (e.g., `rounded-2xl`).

## 📡 API Layer
All external API calls are routed through a centralized Axios instance located in `src/services/api.js`. This service layer manages base URLs, request/response interception, global error handling, and timeout configurations.
