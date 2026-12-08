# Mrityunjay

**Mrityunjay** is a responsive React healthcare support application that helps users quickly discover hospitals, blood banks, and government, NGO, or CSR healthcare schemes.

The application provides city-based hospital browsing, browser geolocation support for distance sorting, blood-group availability summaries, healthcare scheme search and filtering, and local demo authentication.

## Features

- Hospital directory with emergency-bed and ICU-bed information
- City-based filtering for 5 major Indian cities
- Browser geolocation with nearest-hospital sorting
- Google Maps directions and direct phone-call links
- Blood bank directory with available blood groups
- Searchable healthcare scheme directory
- Government, NGO, and CSR category filters
- Login and signup flow using browser local storage
- Protected application routes
- Responsive interface built for desktop and mobile screens

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- JavaScript (ES modules)
- ESLint 9

## Project Structure

```text
Mrityunjay/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   │   ├── bloodBanks.js
│   │   ├── cities.js
│   │   └── schemes.js
│   ├── hooks/
│   │   └── useAuth.js
│   ├── pages/
│   │   ├── AuthPage.jsx
│   │   ├── BloodBanksPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── HospitalsPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── SchemesPage.jsx
│   ├── utils/
│   │   └── geo.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20.19 or newer (Node.js 22.12 or newer is also supported)
- npm

### Installation

```bash
git clone <repository-url>
cd Mrityunjay
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The optimized build is written to the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

## Application Routes

| Route | Access | Description |
| --- | --- | --- |
| `/login` | Public | Sign in to the demo application |
| `/signup` | Public | Create a local demo account |
| `/` | Protected | Dashboard and feature overview |
| `/hospitals` | Protected | Browse and locate hospitals |
| `/blood-banks` | Protected | Browse blood-bank availability |
| `/schemes` | Protected | Search and filter healthcare schemes |

## Demo Data and Authentication

- Hospital, blood bank, and scheme information is bundled in `src/data/`.
- Hospital and blood bank records are illustrative and may not reflect real-time availability.
- User accounts and login state are stored in browser `localStorage`.
- Authentication is for interface demonstration only and does not provide server-side security.
- Geolocation is handled by the browser and requires location permission.

## Important Safety Notice

Mrityunjay is an informational prototype, not an emergency medical service. Always verify hospital capacity, blood availability, contact details, and scheme eligibility directly with the relevant institution.

For a medical emergency, call the local emergency number or visit the nearest appropriate healthcare facility immediately.

## Potential Improvements

- Connect to verified hospital, blood-bank, and scheme APIs
- Add a secure backend and database
- Implement password hashing and real authentication
- Provide real-time bed and blood inventory
- Add multilingual support
- Add tests and automated CI workflows
- Integrate persistent or geospatial search

## Contributing

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes and run lint/build checks.
4. Commit the changes and open a pull request.
