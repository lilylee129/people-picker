# People Picker Demo

A clean, interactive people picker component built with React + Vite. This demo showcases search, multi-select, and keyboard navigation features.

**Live Demo:** https://lilylee129.github.io/people-picker/

## Features

- **Search & Filter**: Type to filter the people list in real-time
- **Multi-select**: Select multiple people from the list
- **Keyboard Navigation**: 
  - Use `↑` and `↓` arrow keys to navigate through results
  - Press `Enter` to select the highlighted person
  - Highlight stays in sync with the filtered list
- **Remove Selection**: Click the × button to remove an individual person
- **Clear All**: Clear all selections with a single click

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Vanilla CSS** - Styling

## About This Demo

This is a public work sample created by Li Yan (GitHub: [@lilylee129](https://github.com/lilylee129)) with assistant help. It demonstrates a practical UI component with realistic interaction patterns. The sample data consists of fictional people names and roles.

## Project Structure

```
├── src/
│   ├── App.jsx         # Main people picker component
│   ├── App.css         # Component styling
│   ├── data.js         # Sample people data
│   ├── main.jsx        # React entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies and scripts
```

## License

MIT
