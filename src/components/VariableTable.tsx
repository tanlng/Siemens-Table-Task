import { AgGridReact } from 'ag-grid-react'
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
  type RowClickedEvent,
  themeQuartz,
} from 'ag-grid-community'
import type { VariableRow } from '../types/variable'

ModuleRegistry.registerModules([AllCommunityModule])

interface VariableTableProps {
  columnDefs: ColDef<VariableRow>[]
  rows: VariableRow[]
  selectedRowId: string | null
  onSelectRow: (rowId: string) => void
}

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
  columnDefs,
  rows,
  selectedRowId,
  onSelectRow,
}: VariableTableProps) {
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
