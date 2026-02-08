# CEXUS Landing Page

A futuristic, minimal landing page for CEXUS with space-themed animations.

## Features
- Multi-page navigation (Home, Vision, Evolution)
- EN/FR language toggle with localStorage persistence
- Space background with animated stars
- Responsive design
- External links to MTL Music Network and Streetz Indeed

## Deployment on Vercel

### Option 1: Deploy from GitHub
1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the settings from `vercel.json`
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI
```bash
npm i -g vercel
vercel
```

## Project Structure
```
├── frontend/
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context (Language)
│   │   ├── App.js          # Main app with routing
│   │   ├── App.css         # Styles including space animations
│   │   └── index.css       # Global styles
│   ├── package.json
│   └── public/
└── vercel.json             # Vercel deployment config
```

## Local Development
```bash
cd frontend
yarn install
yarn start
```

## Built With
- React 19
- React Router DOM
- Framer Motion
- Tailwind CSS

## Author
Founded by [Casper](https://www.instagram.com/casperthe6ix)
