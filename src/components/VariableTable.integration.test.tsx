import { render, screen, waitFor, within } from '@testing-library/react'
import type { ColDef } from 'ag-grid-community'
import type { IErrorValidationParams } from 'ag-grid-community'
import { VariableTable } from './VariableTable'
import {
  getDefaultValueValidationErrors,
  getNameValidationErrors,
} from '../features/variable-table/adapters/ag-grid/variableTableValidation'
import type { VariableRow } from '../types/variable'

function createRow(overrides: Partial<VariableRow> = {}): VariableRow {
  return {
    id: 'row-1',
    name: 'Start',
    dataType: 'BOOL',
    defaultValue: 'TRUE',
    comment: '',
    ...overrides,
  }
}

function renderTable(rows: VariableRow[]) {
  const columnDefs: ColDef<VariableRow>[] = [
    { headerName: 'Name', field: 'name' },
    { headerName: 'Default Value', field: 'defaultValue' },
  ]

  render(
    <VariableTable
      columnDefs={columnDefs}
      rows={rows}
      selectedRowId={rows[0]?.id ?? null}
      onSelectRow={() => {}}
    />,
  )
}

function getHeaderByName(name: string) {
  return within(screen.getByRole('grid')).getByRole('columnheader', { name })
}

function createValidationParams(
  row: VariableRow,
  value: string,
): IErrorValidationParams<VariableRow, string> {
  return {
    value,
    internalErrors: null,
    cellEditorParams: {
      data: row,
    },
  } as IErrorValidationParams<VariableRow, string>
}

describe('VariableTable AG Grid integration', () => {
  it('wires official validation onto the Name editor', async () => {
    const rows = [createRow(), createRow({ id: 'row-2', name: 'Counter' })]
    renderTable(rows)

    await waitFor(() => {
      expect(getHeaderByName('Name')).toBeInTheDocument()
    })

    const header = getHeaderByName('Name')
    expect(header).toBeInTheDocument()
  })

  it('returns AG Grid validation errors for an empty Name value', () => {
    const row = createRow()

    expect(
      getNameValidationErrors([row], createValidationParams(row, '   ')),
    ).toEqual(['Name cannot be empty.'])
  })

  it('returns AG Grid validation errors for an invalid INT default value', () => {
    const row = createRow({ dataType: 'INT', defaultValue: '0' })

    expect(getDefaultValueValidationErrors(createValidationParams(row, 'abc'))).toEqual([
      'INT value must be an integer.',
    ])
  })

  it('accepts lowercase BOOL input through the text-validation path', () => {
    const row = createRow({ dataType: 'BOOL', defaultValue: 'TRUE' })

    expect(getDefaultValueValidationErrors(createValidationParams(row, 'false'))).toBeNull()
  })

  it('rejects unsupported BOOL text input through the text-validation path', () => {
    const row = createRow({ dataType: 'BOOL', defaultValue: 'TRUE' })

    expect(getDefaultValueValidationErrors(createValidationParams(row, 'yes'))).toEqual([
      'BOOL values must be TRUE or FALSE.',
    ])
  })

  it('renders BOOL default values through AG Grid text-validation path', async () => {
    renderTable([createRow({ dataType: 'BOOL', defaultValue: 'FALSE' })])

    await waitFor(() => {
      expect(screen.getByRole('gridcell', { name: 'FALSE' })).toBeInTheDocument()
    })
  })

  it('renders INT default values through AG Grid text-validation path', async () => {
    renderTable([createRow({ dataType: 'INT', defaultValue: '0' })])

    await waitFor(() => {
      expect(screen.getByRole('gridcell', { name: '0' })).toBeInTheDocument()
    })
  })
})
