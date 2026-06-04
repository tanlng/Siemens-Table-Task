import { useMemo } from 'react'
import { AgGridReact } from 'ag-grid-react'
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
  type IErrorValidationParams,
  type RowClickedEvent,
  type ValueFormatterParams,
  type ValueSetterParams,
  themeQuartz,
} from 'ag-grid-community'
import {
  getDefaultValueValidationErrors,
  getNameValidationErrors,
} from './VariableTable.validation'
import {
  preprocessValidationResult,
  validateDefaultValue,
  validateName,
} from '../domain/variableTable'
import type { DataType, EditableField, VariableRow } from '../types/variable'

ModuleRegistry.registerModules([AllCommunityModule])

interface VariableTableProps {
  rows: VariableRow[]
  selectedRowId: string | null
  onSelectRow: (rowId: string) => void
  onChangeDataType: (rowId: string, nextType: DataType) => void
  onUpdateField: (rowId: string, field: EditableField, value: string) => void
}

const dataTypeOptions: DataType[] = ['BOOL', 'INT']

const variableTableTheme = themeQuartz.withParams({
  accentColor: '#5b9bd5',
  backgroundColor: '#ffffff',
  borderColor: '#d6d6d6',
  browserColorScheme: 'light',
  cellHorizontalPadding: 6,
  fontFamily: '"Segoe UI", sans-serif',
  fontSize: 12,
  foregroundColor: '#1f1f1f',
  headerBackgroundColor: '#ececec',
  headerTextColor: '#1f1f1f',
  oddRowBackgroundColor: '#ffffff',
  rowHoverColor: '#eef5fd',
  selectedRowBackgroundColor: '#d9e9fb',
})

export function VariableTable({
  rows,
  selectedRowId,
  onSelectRow,
  onChangeDataType,
  onUpdateField,
}: VariableTableProps) {
  const columnDefs = useMemo<ColDef<VariableRow>[]>(
    () => [
      {
        headerName: 'Index',
        colId: 'index',
        width: 88,
        editable: false,
        suppressMovable: true,
        valueGetter: (params) => (params.node?.rowIndex ?? 0) + 1,
      },
      {
        headerName: 'Name',
        field: 'name',
        width: 220,
        editable: true,
        singleClickEdit: true,
        cellEditor: 'agTextCellEditor',
        cellEditorParams: {
          getValidationErrors: (params: IErrorValidationParams<VariableRow, string>) =>
            getNameValidationErrors(rows, params),
        },
        valueSetter: (params: ValueSetterParams<VariableRow>) => {
          if (!params.data) {
            return false
          }

          const result = validateName(rows, String(params.newValue ?? ''), params.data.id)
          preprocessValidationResult(rows, String(params.newValue ?? ''), result);
          if (result.ok && result.value !== undefined) {
            onUpdateField(params.data.id, 'name', result.value)
            return true
          }

          return false
        },
      },
      {
        headerName: 'Data Type',
        field: 'dataType',
        width: 160,
        editable: true,
        singleClickEdit: false,
        cellEditor: 'agSelectCellEditor',
        cellEditorParams: {
          values: dataTypeOptions,
        },
        valueSetter: (params: ValueSetterParams<VariableRow>) => {
          const nextType = params.newValue as DataType
          if (!params.data || !nextType) {
            return false
          }

          onChangeDataType(params.data.id, nextType)
          return true
        },
        valueFormatter: (params: ValueFormatterParams<VariableRow>) =>
          String(params.value ?? ''),
      },
      {
        headerName: 'Default Value',
        field: 'defaultValue',
        width: 180,
        editable: (params) => Boolean(params.data?.dataType),
        singleClickEdit: true,
        cellEditor: 'agTextCellEditor',
        cellEditorParams: {
          getValidationErrors: (params: IErrorValidationParams<VariableRow, string>) =>
            getDefaultValueValidationErrors(params),
        },
        valueSetter: (params: ValueSetterParams<VariableRow>) => {
          if (!params.data) {
            return false
          }

          const result = validateDefaultValue(params.data, String(params.newValue ?? ''))
          if (result.ok && result.value !== undefined) {
            onUpdateField(params.data.id, 'defaultValue', result.value)
            return true
          }

          return false
        },
      },
      {
        headerName: 'Comment',
        field: 'comment',
        width: 300,
        editable: true,
        singleClickEdit: true,
        cellEditor: 'agTextCellEditor',
        valueSetter: (params: ValueSetterParams<VariableRow>) => {
          if (params.data) {
            onUpdateField(params.data.id, 'comment', String(params.newValue ?? ''))
            return true
          }

          return false
        },
      },
    ],
    [onChangeDataType, onUpdateField, rows],
  )

  return (
    <div className="table-panel">
      <div className="variable-grid">
        <AgGridReact<VariableRow>
          rowData={rows}
          columnDefs={columnDefs}
          headerHeight={28}
          rowHeight={28}
          domLayout="autoHeight"
          theme={variableTableTheme}
          tooltipShowDelay={200}
          tooltipHideDelay={10000}
          suppressMovableColumns
          suppressRowTransform
          stopEditingWhenCellsLoseFocus
          invalidEditValueMode="revert"
          getRowId={(params) => params.data.id}
          rowSelection={{ mode: 'singleRow', checkboxes: false, enableClickSelection: true }}
          overlayNoRowsTemplate='<div class="table-empty">No variables</div>'
          rowClassRules={{
            'table-row--selected': (params) => params.data?.id === selectedRowId,
          }}
          defaultColDef={{
            resizable: false,
            sortable: false,
            filter: false,
          }}
          onRowClicked={(event: RowClickedEvent<VariableRow>) => {
            if (event.data) {
              onSelectRow(event.data.id)
            }
          }}
        />
      </div>
    </div>
  )
}
