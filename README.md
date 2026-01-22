# Star Wars Character Searcher

A simple Star Wars character search application built with Lit web components.

## Features

- Search for Star Wars characters by name
- View character list with name and birth year
- Click a character to view their profile (name, birth year, gender)

## Setup

### Prerequisites

- Node.js (v16 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd star-wars-character-searcher
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the URL shown in the terminal).

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Tech Stack

- [Lit](https://lit.dev/) - Web Components library
- [SWAPI](https://swapi.dev/) - Star Wars API
- [Vite](https://vitejs.dev/) - Build tool and dev server

## Project Structure

```
├── index.html              # Entry HTML file
├── src/
│   ├── sw-app.js           # Main application component
│   ├── components/
│   │   ├── search-bar.js   # Search input component
│   │   ├── character-list.js   # Character list display
│   │   └── character-profile.js # Character detail view
│   └── services/
│       └── swapi-service.js    # SWAPI API service
└── README.md
```
