# Siemens Table Task

React + TypeScript implementation of a simplified Siemens TIA Portal inspired variable table editor.

## Run Locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Scripts

```bash
npm run build
npm run lint
npm run test
```

## Delivery

Submit the project through GitHub or another code management platform. Do not include `node_modules`; dependencies can be restored with `npm install`.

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
    VariableTable.validation.ts
    VariableTableEditor.tsx
  domain/
    variableTable.ts
  features/
    variable-table/
      hooks/
        useVariableTableEditor.ts
  types/
    variable.ts
  App.tsx
  App.css
```
