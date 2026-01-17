/**
 * Main App component with routing
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CsvUploadPage } from './pages/CsvUploadPage';
import { HeatmapPage } from './pages/HeatmapPage';
import { TreeTablePage } from './pages/TreeTablePage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CsvUploadPage />} />
        <Route path="/heatmap" element={<HeatmapPage />} />
        <Route path="/tree-table" element={<TreeTablePage />} />
      </Routes>
    </BrowserRouter>
  );
}
