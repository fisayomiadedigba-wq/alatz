# alatz

alatz is a real-time local alert platform for Nigeria. Get instant updates on traffic, security, accidents, fire outbreaks, water supply, power outages, jobs, news, and community promotions in your area.

## Features

- **Real-time Alerts**: Live updates on incidents and events in your neighborhood
- **Location-based**: Filter alerts by your selected zone (Ikeja, Lekki Phase 1, Yaba, Victoria Island, Surulere, Maryland, Ajah, Ibadan, Ikorodu, Oshodi, Agege, Festac)
- **Category Filtering**: Choose which alert categories matter to you (Traffic, Security, Accident, Fire, Water, Power, Job, News, Promo, Other)
- **Search**: Find alerts by keyword, location, or category
- **WhatsApp Integration**: Post sponsored alerts and job listings directly via WhatsApp
- **Save Alerts**: Bookmark important alerts for quick access
- **Community Feedback**: Vote on whether alerts are still happening or have been cleared

## Tech Stack

- **React 19** - UI framework
- **TypeScript 5.7** - Type safety
- **Vite 8** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **React Router** - Client-side routing
- **Leaflet** - Interactive maps
- **Vitest** - Unit testing

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:8443`

### Building for Production

```bash
# Build the app
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # Base UI components (Icon, Switch)
│   ├── AlertCard.tsx
│   ├── BottomNav.tsx
│   ├── Header.tsx
│   ├── MapView.tsx
│   ├── Onboarding.tsx
│   ├── PostAlertCard.tsx
│   └── Profile.tsx
├── pages/           # Page components
│   ├── HomePage.tsx
│   ├── NotificationsPage.tsx
│   ├── SavedPage.tsx
│   ├── ProfilePage.tsx
│   ├── WelcomePage.tsx
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── AboutPage.tsx
│   ├── PrivacyPage.tsx
│   └── TermsPage.tsx
├── lib/             # Utilities and helpers
│   ├── alertUtils.ts
│   ├── locationUtils.ts
│   └── api.ts
├── contexts/        # React contexts
│   └── AuthContext.tsx
├── data/            # Mock data
│   └── mockAlerts.ts
├── types/           # TypeScript types
│   └── alert.ts
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Deployment

This project is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will deploy automatically.

### Manual Deployment

```bash
# Build the project
pnpm build

# Deploy the dist folder to your hosting service
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is proprietary software. All rights reserved.

## Contact

For inquiries, contact: [your-email@example.com]

---

Built with ❤️ for Nigerian communities
