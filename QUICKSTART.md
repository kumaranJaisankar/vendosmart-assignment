# Quick Start Guide

## Installation & Running the Application

### Step 1: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies:
- React and React DOM
- React Router DOM
- TypeScript
- Tailwind CSS
- Vite
- All development dependencies

### Step 2: Start Development Server

After installation completes, run:

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Step 3: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## Using the Application

### CSV Upload & Heatmap

1. **Upload a CSV file**:
   - Click the upload area or drag & drop a CSV file
   - Use the provided `public/sample-data.csv` for testing

2. **View the Heatmap**:
   - After successful upload, click "View Heatmap Table →"
   - See color-coded supplier rates (green=lowest, red=highest)
   - View percentage differences from estimated rates

3. **Table Features**:
   - **Sort**: Click column headers to sort (asc/desc)
   - **Hide/Show Columns**: Click "Column Controls" → Toggle checkboxes
   - **Freeze Columns**: Click "Column Controls" → "Freeze up to here" button

### Tree Table

1. Click "View Tree Table Demo →" from any page
2. Click folder icons to expand/collapse categories
3. View hierarchical data structure
4. Use "Collapse All" button to collapse entire tree

## Building for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Troubleshooting

### npm install fails
- Ensure Node.js 18+ is installed
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and try again

### Port 5173 already in use
- Change port in `vite.config.ts`:
  ```ts
  export default defineConfig({
    server: { port: 3000 }
  })
  ```

### TypeScript errors
- Ensure you're using TypeScript 5.5+
- Run `npm install` again to ensure all types are installed

## File Structure Quick Reference

- `src/pages/` - Main application pages
- `src/components/` - Reusable UI components
- `src/hooks/` - Custom React hooks
- `src/utils/` - Pure utility functions
- `src/types/` - TypeScript type definitions
- `public/sample-data.csv` - Sample CSV file for testing

## Features Summary

✅ CSV parsing with validation  
✅ Heatmap visualization (per-row color coding)  
✅ Percentage difference calculation  
✅ Column freeze (Excel-like)  
✅ Column sorting (asc/desc/null)  
✅ Column hide/show  
✅ Hierarchical tree table  
✅ Expand/collapse tree nodes  
✅ Fully typed with TypeScript  
✅ Production-ready architecture
