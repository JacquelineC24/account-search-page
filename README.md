# Account Search Page

I approached the design of the Account Search Page with modern tools (React, TypeScript, and Vite) to closely mirror the Figma , while also prioritizing a clear, usable UI. While designing features, I came across uncertainties based on the prototype such as the placement of the filter panel collapse button. Normally, I would be in communication with the designer for clarification, but for this project I made some of my own design choices which included making the filters panel not extend to the top, so that the filters button can be reused to collapse it. When it came to design of the code and architecture itself, I chose to organize related files by folders and prioritize extensibility by including features such as filtering logic in a separate common utils folder to be reused in multiple places. 

## Features

- Advanced search with balance operators and date range filters
- Column-based search with real-time filtering
- Collapsible sidebar navigation
- Responsive table with sticky headers
- Filter panel with default and advanced options

## Tech Stack

React 18 • TypeScript • Vite • React Router • CSS

## How to Run

**Prerequisites:** Node.js (v16+) and npm

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start dev server:
   ```bash
   npm run dev
   ```

3. Open browser to `http://localhost:5173`

## Project Structure

```
src/
├── components/         # UI components (Table, Filters, Sidebar, Navigation)
├── pages/              # PrimarySearch, SecondarySearch
├── data/               # mockData.ts (100+ sample accounts)
├── utils/              # searchUtils.ts (filter logic)
├── styles/             # 7 modular CSS files
├── account.ts          # TypeScript type definitions
└── App.tsx             # Main app component
```

## Design Approach

### Architecture
- **Component-Based Structure**: Separate, reusable components for table, filters, sidebar, and navigation
- **State Management**: React hooks (useState) with props for parent-child communication
- **Modular CSS**: Split into 7 organized files (base, layout, sidebar, navigation, buttons, table, filters)

### Search & Filtering
- **Column Search**: filtering within individual table columns
- **Advanced Filters**: currently only for balance and date range filters but can expand to accomadate more
- **Centralized Logic**: Filter utilities in `searchUtils.ts` for consistent data processing and minimization of duplicated code

### User Experience
- Collapsed sidebar by default to maximize content space
- Filter panel accessible from both main and advanced routes
- Sticky table headers for easier data navigation
- Custom SVG icons for intuitive navigation
- Responsive layout with horizontal/vertical scrolling

### Data Flow
1. Mock data loaded from `mockData.ts`
2. User applies filters (column search or advanced panel)
3. Filter functions process data in `searchUtils.ts`
4. Filtered results update table display in real-time
5. State maintained at page level components

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

---

**Note**: This is a prototype using mock data. No backend required.
