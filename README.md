# Harshal Sharda - Portfolio

A clean, professional portfolio website built with React and Tailwind CSS, showcasing real projects and learning journey for frontend and AI/ML internship opportunities.

## Features

- **Responsive Design**: Mobile-first approach that works on all devices
- **Dark Mode**: Toggle between light and dark themes with preference persistence
- **Clean UI**: Minimal design focusing on content and readability
- **Real Projects**: Honest showcase of actual work without exaggeration
- **Interview-Ready**: Content structured for quick technical review

## Tech Stack

- React 18
- Vite (build tool)
- Tailwind CSS
- JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd CodeAlpha_Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit the URL shown in the terminal (usually `http://localhost:5173`)

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```
CodeAlpha_Portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.jsx          # Landing section with CTA
│   │   ├── Skills.jsx         # Skills display (no progress bars)
│   │   ├── Projects.jsx       # Project showcase
│   │   ├── Learning.jsx       # Certifications
│   │   ├── About.jsx          # Brief introduction
│   │   ├── Contact.jsx        # Contact information
│   │   └── ThemeToggle.jsx    # Dark mode toggle
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles + Tailwind
├── index.html                 # HTML entry point
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── package.json               # Dependencies
```

## Customization

### Update Personal Information

1. **Contact Details** (`src/components/Contact.jsx`):
   - Replace `harshal@example.com` with your actual email
   - Update LinkedIn and GitHub URLs

2. **Projects** (`src/components/Projects.jsx`):
   - Modify project descriptions to match your actual work
   - Keep the Problem/Solution/Tech/Learning format

3. **Skills** (`src/components/Skills.jsx`):
   - Only add skills you've actually used
   - Remove any skills you're not comfortable discussing

4. **About** (`src/components/About.jsx`):
   - Personalize the introduction while keeping it concise (4-5 lines)

### Styling

- Colors are defined in `tailwind.config.js`
- Modify the `theme.extend.colors` section to change the color scheme
- Global styles are in `src/index.css`

## Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## Design Principles

- **Honesty**: No exaggerated claims or fake experience
- **Clarity**: Interview-ready explanations
- **Simplicity**: Clean design without unnecessary animations
- **Accessibility**: Readable in both light and dark modes
- **Performance**: Fast loading with minimal dependencies

## License

This project is open source and available for personal use.

## Contact

For questions or feedback, reach out via the contact information in the portfolio.
