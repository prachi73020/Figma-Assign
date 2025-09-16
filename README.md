# Invoice Dashboard (Vite + React)

## What this is
A simple responsive dashboard implementation based on the provided screenshots.
It uses React + Recharts and plain CSS.

## How to run locally
1. Install dependencies:
   ```
   npm install
   ```
2. Run development server:
   ```
   npm run dev
   ```
3. Build for production:
   ```
   npm run build
   npm run preview
   ```

## How to deploy (Vercel)
1. Push this project to GitHub.
2. Go to Vercel, import the repo.
3. Use default settings (Framework: Vite).
4. Deploy — Vercel will run `npm install` and `npm run build`.

## Notes
- The project uses Recharts for the Income Trend chart.
- Styling is in `src/styles.css`. Tweak to match the Figma more closely.