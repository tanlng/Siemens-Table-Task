# Siemens Table Task

React + TypeScript implementation of a simplified Siemens TIA Portal inspired variable table editor.

## Run Locally

Recommended environment:

- Node.js `22+`
- Verified locally with Node.js `v24.16.0`

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

If the default npm registry is slow in your network environment, you may optionally switch to a mirror before installing dependencies:

```bash
npm config set registry https://registry.npmmirror.com
```

You can restore the default registry later with:

```bash
npm config set registry https://registry.npmjs.org
```

## Scripts

```bash
npm run build
npm run lint
npm run test
```

## Requirement Notes

- The page starts with an empty table. The story card rows are examples only.
- `Index` is derived from the rendered row order and is not stored in row data.
- A newly added incomplete row is not treated as a global error row. The AC only defines validation when a cell is edited and saved.
- Invalid cell edits follow AG Grid validation behavior: the invalid value is rejected/reverted, and the editor tooltip shows the error on hover.
- `BOOL` default values are edited as text to match AC6. Inputs such as `true`, `false`, `TRUE`, and `FALSE` are accepted and saved as `TRUE` or `FALSE`.

## Acceptance Criteria

- AC1: Empty table, fixed columns, read-only index, `Add Row` and `Delete Row`.
- AC2: `Add Row` appends a blank row.
- AC3: `Delete Row` removes the selected row and indexes are recalculated.
- AC4: `Name` is required and unique case-insensitively.
- AC5: `Data Type` supports `BOOL` and `INT`; switching type resets default value to `TRUE` or `0`.
- AC6: `BOOL` default value accepts `true/false` case-insensitively and displays uppercase.
- AC7: `INT` default value accepts only 32-bit signed integers.
- AC8: `Comment` accepts any text and may be empty.

## Tech Stack

- React 19
- TypeScript
- Vite
- AG Grid Community
- Vitest

## Project Structure

```text
src/
  components/
    VariableTable.tsx
    VariableTableEditor.tsx
  features/
    variable-table/
      domain/
        variableTable.ts
        variableTable.test.ts
      adapters/
        ag-grid/
          createVariableTableColumnDefs.ts
          variableTableValidation.ts
      hooks/
        useVariableTableEditor.ts
  views/
    variable-table/
      VariableTableEditorView.tsx
  types/
    variable.ts
  App.tsx
  App.css
```
