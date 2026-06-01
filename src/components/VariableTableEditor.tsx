import { useVariableTableEditor } from '../features/variable-table/hooks/useVariableTableEditor'
import { VariableTable } from './VariableTable'

export function VariableTableEditor() {
  const { state, actions } = useVariableTableEditor()

  return (
    <section className="editor-shell">
      <div className="editor-toolbar">
        <div className="toolbar-actions">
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
        </div>
      </div>

      <VariableTable
        rows={state.rows}
        selectedRowId={state.selectedRowId}
        onSelectRow={actions.selectRow}
        onChangeDataType={actions.changeDataType}
        onUpdateField={actions.updateField}
      />
    </section>
  )
}
