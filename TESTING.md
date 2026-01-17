# Testing Guide

## Manual Testing Checklist

### CSV Upload Testing

#### Valid CSV Files
- [ ] Upload `public/sample-data.csv`
- [ ] Verify successful parse message
- [ ] Check data count matches file
- [ ] Navigate to heatmap view

#### Invalid CSV Files
- [ ] Upload non-CSV file (.txt, .xlsx)
  - Expected: Error message "Please select a CSV file"
- [ ] Upload CSV with missing headers
  - Expected: List of missing headers
- [ ] Upload CSV with invalid numbers
  - Expected: Row-specific error messages
- [ ] Upload empty CSV
  - Expected: "CSV file is empty" error

#### Edge Cases
- [ ] CSV with only headers (no data rows)
- [ ] CSV with empty rows (should skip)
- [ ] CSV with missing supplier rates (should show "-")
- [ ] CSV with negative numbers (should parse correctly)

### Heatmap Table Testing

#### Color Coding
- [ ] Verify minimum rate is green
- [ ] Verify maximum rate is red
- [ ] Verify intermediate values are yellow/orange
- [ ] Check all supplier rates have same color if equal
- [ ] Verify non-supplier columns have no color

#### Percentage Calculation
- [ ] Check positive percentages show "+" prefix
- [ ] Check negative percentages show "-" prefix
- [ ] Verify calculation: `(supplier - estimated) / estimated * 100`
- [ ] Check zero estimated rate shows "N/A"
- [ ] Verify missing supplier rates show "-"

#### Column Sorting
- [ ] Click column header → sorts ascending
- [ ] Click again → sorts descending
- [ ] Click again → removes sort
- [ ] Test with text columns (Item Code, Material)
- [ ] Test with numeric columns (Quantity, Rates)
- [ ] Verify sort icon changes (none → up → down)
- [ ] Check missing values sort to end

#### Column Freeze
- [ ] Open "Column Controls" dropdown
- [ ] Click "Freeze up to here" on Material column
  - Expected: Item Code and Material frozen
- [ ] Scroll horizontally
  - Expected: Frozen columns stay visible
- [ ] Verify shadow appears on frozen boundary
- [ ] Freeze different column
  - Expected: Previous freeze removed

#### Column Hide/Show
- [ ] Open "Column Controls"
- [ ] Uncheck "Quantity"
  - Expected: Column disappears
- [ ] Check "Quantity" again
  - Expected: Column reappears
- [ ] Hide all supplier columns
  - Expected: Only base columns visible
- [ ] Show all columns again

#### Combined Features
- [ ] Freeze + Sort
  - Expected: Both work independently
- [ ] Hide + Sort
  - Expected: Hidden columns not in sort
- [ ] Freeze + Hide
  - Expected: Only visible columns can be frozen

### Tree Table Testing

#### Expand/Collapse
- [ ] Click folder icon on "Electronics"
  - Expected: Shows sub-categories
- [ ] Click again
  - Expected: Collapses
- [ ] Expand multiple levels deep
  - Expected: Proper nesting maintained
- [ ] Click "Collapse All"
  - Expected: All nodes collapse

#### Visual Hierarchy
- [ ] Verify indentation increases per level (24px)
- [ ] Check icons: 📁 (category), 📂 (sub), 📄 (item)
- [ ] Verify item data shown only for leaf nodes
- [ ] Check table alignment maintained at all depths

#### Navigation
- [ ] Expand "Electronics" → "Computers" → "Laptops"
  - Expected: See laptop items
- [ ] Verify data for each item:
  - Item Code
  - Description
  - Quantity
  - Rate ($X.XX format)

### Navigation Testing

#### Route Changes
- [ ] Upload CSV → navigate to heatmap
  - Expected: Data preserved
- [ ] Refresh on heatmap page
  - Expected: Redirects to upload (no data)
- [ ] Click "Back to CSV Upload"
  - Expected: Returns to upload page
- [ ] Click "View Tree Table Demo"
  - Expected: Shows tree table

#### State Persistence
- [ ] Upload CSV, navigate to heatmap, use browser back
  - Expected: Returns to upload page
- [ ] Tree table → upload → tree table
  - Expected: Tree state reset

### Responsive Testing

#### Desktop (1920x1080)
- [ ] All tables fully visible
- [ ] No horizontal scroll on initial load
- [ ] Dropdowns position correctly

#### Laptop (1366x768)
- [ ] Tables scrollable horizontally
- [ ] Controls remain accessible
- [ ] Text readable

#### Tablet (768x1024)
- [ ] Layout adapts
- [ ] Touch targets large enough
- [ ] Scrolling smooth

### Performance Testing

#### Small Dataset (15 rows)
- [ ] Parse time < 100ms
- [ ] Render time < 200ms
- [ ] Smooth sorting/filtering

#### Medium Dataset (100 rows)
- [ ] Parse time < 500ms
- [ ] Render time < 1s
- [ ] Scrolling smooth

#### Large Dataset (1000 rows)
- [ ] Parse time < 5s
- [ ] Initial render < 3s
- [ ] Sorting < 1s

### Accessibility Testing

#### Keyboard Navigation
- [ ] Tab through form inputs
- [ ] Space/Enter to click buttons
- [ ] Arrow keys in dropdowns
- [ ] Focus visible on all interactive elements

#### Screen Reader
- [ ] File input announced
- [ ] Errors read aloud
- [ ] Table headers announced
- [ ] Button purposes clear

#### Color Contrast
- [ ] Text meets WCAG AA (4.5:1)
- [ ] Heatmap distinguishable
- [ ] Error states clear

## Automated Testing (Future Implementation)

### Unit Test Examples

```typescript
// csvParser.test.ts
describe('parseCSV', () => {
  it('should parse valid CSV', () => {
    const csv = 'Item Code,Material,Quantity,Estimated Rate,...\nITM001,Steel,100,50,...';
    const result = parseCSV(csv);
    expect(result.data).toHaveLength(1);
    expect(result.errors).toHaveLength(0);
  });

  it('should detect missing headers', () => {
    const csv = 'Wrong,Headers\n1,2';
    const result = parseCSV(csv);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});

// heatmap.test.ts
describe('interpolateColor', () => {
  it('should return green for minimum', () => {
    const color = interpolateColor(10, 10, 20);
    expect(color).toBe('#22c55e'); // Green
  });

  it('should return red for maximum', () => {
    const color = interpolateColor(20, 10, 20);
    expect(color).toBe('#ef4444'); // Red
  });
});

// sort.test.ts
describe('sortByKey', () => {
  it('should sort numbers ascending', () => {
    const data = [{ val: 3 }, { val: 1 }, { val: 2 }];
    const sorted = sortByKey(data, 'val', 'number', 'asc');
    expect(sorted[0].val).toBe(1);
  });
});
```

### Component Test Examples

```typescript
// HeatmapTable.test.tsx
describe('HeatmapTable', () => {
  const mockData: CSVRowData[] = [
    {
      itemCode: 'ITM001',
      material: 'Steel',
      quantity: 100,
      estimatedRate: 50,
      supplier1: 48,
      supplier2: 52,
    },
  ];

  it('should render table with data', () => {
    render(<HeatmapTable data={mockData} />);
    expect(screen.getByText('ITM001')).toBeInTheDocument();
    expect(screen.getByText('Steel')).toBeInTheDocument();
  });

  it('should sort when header clicked', () => {
    render(<HeatmapTable data={mockData} />);
    const header = screen.getByText('Item Code');
    fireEvent.click(header);
    // Assert sort state changed
  });

  it('should apply heatmap colors', () => {
    render(<HeatmapTable data={mockData} />);
    const cells = screen.getAllByRole('cell');
    const supplier1Cell = cells.find(c => c.textContent?.includes('48'));
    expect(supplier1Cell).toHaveStyle({ backgroundColor: expect.any(String) });
  });
});
```

### E2E Test Examples

```typescript
// csv-upload-flow.spec.ts
test('complete CSV upload flow', async ({ page }) => {
  await page.goto('/');
  
  // Upload file
  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles('public/sample-data.csv');
  
  // Wait for parse
  await page.waitForSelector('text=Successfully parsed');
  
  // Navigate to heatmap
  await page.click('text=View Heatmap Table');
  
  // Verify on heatmap page
  await expect(page.locator('h1')).toContainText('Heatmap');
  
  // Verify data rendered
  await expect(page.locator('table tbody tr')).toHaveCount(15);
});

test('column freeze functionality', async ({ page }) => {
  // ... navigate to heatmap with data ...
  
  await page.click('text=Column Controls');
  await page.click('text=Freeze up to here');
  
  // Scroll horizontally
  await page.locator('table').evaluate(el => el.scrollLeft = 500);
  
  // Verify frozen column still visible
  const frozenColumn = page.locator('th:has-text("Item Code")');
  await expect(frozenColumn).toBeVisible();
});
```

## Bug Report Template

When reporting issues, include:

### Environment
- OS: [Windows/Mac/Linux]
- Browser: [Chrome/Firefox/Safari + version]
- Screen resolution: [1920x1080]

### Steps to Reproduce
1. Navigate to...
2. Click on...
3. Enter...

### Expected Behavior
What should happen

### Actual Behavior
What actually happens

### Screenshots
Attach if applicable

### Console Errors
Any errors in browser console

## Performance Benchmarks

### Target Metrics
- CSV parse (100 rows): < 500ms
- Table render (100 rows): < 1s
- Sort operation: < 200ms
- Freeze operation: < 100ms

### How to Measure
```typescript
// In browser console
console.time('parse');
// Upload CSV
console.timeEnd('parse');

console.time('render');
// Navigate to table
console.timeEnd('render');
```

## Known Limitations

### Current Version
1. CSV parsing uses simple comma-split (no quoted commas)
2. No pagination (performance degrades with 1000+ rows)
3. Column positions calculated with approximate widths
4. Tree expansion state not persisted

### Planned Improvements
1. Use Papa Parse for robust CSV handling
2. Implement virtual scrolling for large datasets
3. Measure column widths dynamically
4. Persist tree state to localStorage

## Testing Tools Setup

### Recommended Stack
```json
{
  "devDependencies": {
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/user-event": "^14.5.0",
    "vitest": "^1.0.0",
    "@playwright/test": "^1.40.0"
  }
}
```

### Test Commands
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test"
  }
}
```

## Smoke Test Script

Quick validation before deployment:

```bash
# 1. Build succeeds
npm run build

# 2. No TypeScript errors
npx tsc --noEmit

# 3. No linting errors (if ESLint configured)
npm run lint

# 4. Preview works
npm run preview
# Visit localhost:4173 and manually test key flows
```

## Test Data Files

### Valid CSV Variants
- `sample-data.csv` - Happy path (15 rows)
- `large-data.csv` - Performance test (1000 rows)
- `minimal-data.csv` - Edge case (1 row)

### Invalid CSV Variants
- `missing-headers.csv` - Header validation
- `invalid-numbers.csv` - Type validation
- `empty.csv` - Empty file handling

Create these in `public/test-data/` for testing.
