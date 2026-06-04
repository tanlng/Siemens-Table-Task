import { useMemo } from 'react'
import { VariableTable } from '../../components/VariableTable'
import { VariableTableEditor } from '../../components/VariableTableEditor'
import { createVariableTableColumnDefs } from '../../features/variable-table/adapters/ag-grid/createVariableTableColumnDefs'
import { useVariableTableEditor } from '../../features/variable-table/hooks/useVariableTableEditor'

export function VariableTableEditorView() {
  const { state, actions } = useVariableTableEditor()

  const columnDefs = useMemo(
    () =>
      createVariableTableColumnDefs({
        rows: state.rows,
        onChangeDataType: actions.changeDataType,
        onUpdateField: actions.updateField,
      }),
    [actions.changeDataType, actions.updateField, state.rows],
  )

  return (
    <VariableTableEditor
      toolbar={
        <>
          <button type="button" className="toolbar-button toolbar-button--primary" onClick={actions.addRow}>
            Add Row
          </button>
          <button
            type="button"
            className="toolbar-button toolbar-button--danger"
            onClick={actions.deleteRow}
          >
            Delete Row
          </button>
        </>
      }
    >
      <VariableTable
        columnDefs={columnDefs}
        rows={state.rows}
        selectedRowId={state.selectedRowId}
        onSelectRow={actions.selectRow}
      />
    </VariableTableEditor>
  )
}
