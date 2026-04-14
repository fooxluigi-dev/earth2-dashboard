# Earth2 Portfolio Dashboard

A stunning, dark-themed portfolio dashboard for Earth2.io user **CacaoMeraviglia** - a professional virtual estate dealer with 492 properties across the globe.

![Dashboard Preview](https://via.placeholder.com/1200x630/0a0a0a/00D26A?text=Earth2+Portfolio+Dashboard)

## Features

- **Hero Profile Section** - User avatar, verified badge, T1 owner status
- **Net Worth Display** - Large E$17,807.38 net worth with gain statistics
- **Interactive Charts** - Properties by country (bar chart) and tier distribution (donut chart)
- **Sortable Properties Table** - 492 properties with search, filter by tier, and pagination
- **Premium Dark Theme** - Background #0a0a0a with Earth2 brand green (#00D26A)

## Tech Stack

- **Next.js 14** - App Router with TypeScript
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Beautiful charts (BarChart, PieChart)
- **Lucide React** - Clean icon library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd /Users/openclaw/earth2-dashboard

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
earth2-dashboard/
├── app/
│   ├── globals.css      # Tailwind + custom dark theme styles
│   ├── layout.tsx       # Root layout with Inter font
│   └── page.tsx         # Main dashboard page
├── data/
│   ├── profile.json     # Static profile data from API
│   └── properties.json  # 492 property entries
├── lib/
│   └── types.ts         # TypeScript interfaces
├── README.md
├── vercel.json          # Vercel deployment config
└── .gitignore
```

## Updating Data

The dashboard uses static JSON files for data. To update:

1. **Profile Data**: Edit `data/profile.json` with new values from the Earth2 API
2. **Properties Data**: Edit `data/properties.json` to add/remove/modify properties

API endpoint for reference:
```
https://app.earth2.io/api/v2/user_info/7042ea1b-f8d7-4695-a8e5-5e514eb7d066/
```

## Deploy to Vercel

The project is configured for Vercel deployment:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Customization

### Colors
Edit `app/globals.css` to customize the theme:
```css
:root {
  --earth-green: #00D26A;
  --bg-dark: #0a0a0a;
  --bg-card: #141414;
}
```

### User Data
Edit `data/profile.json` to use a different Earth2 user:
```json
{
  "id": "your-user-id",
  "username": "your-username",
  ...
}
```

## License

MIT - Built for educational and portfolio purposes.
