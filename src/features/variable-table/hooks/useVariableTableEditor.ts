import { useState } from 'react'
import {
  createEmptyRow,
  getDefaultValueByType,
} from '../../../domain/variableTable'
import type { DataType, EditableField, VariableRow } from '../../../types/variable'

export interface VariableTableEditorState {
  rows: VariableRow[]
  selectedRowId: string | null
}

export interface VariableTableEditorActions {
  addRow: () => void
  deleteRow: () => { ok: boolean; message?: string }
  selectRow: (rowId: string) => void
  changeDataType: (rowId: string, nextType: DataType) => void
  updateField: (rowId: string, field: EditableField, value: string) => void
}

export function useVariableTableEditor(): {
  state: VariableTableEditorState
  actions: VariableTableEditorActions
} {
  const [rows, setRows] = useState<VariableRow[]>([])
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null)
  const addRow = () => {
    const nextRow = createEmptyRow()
    setRows((current) => [...current, nextRow])
    setSelectedRowId(nextRow.id)
  }

  const deleteRow = () => {
    if (!selectedRowId) {
      return {
        ok: false,
        message: 'Select a row before deleting it.',
      }
    }

    setRows((current) => current.filter((row) => row.id !== selectedRowId))
    setSelectedRowId(null)

    return { ok: true }
  }

  const changeDataType = (rowId: string, nextType: DataType) => {
    setRows((current) =>
      current.map((row) =>
        row.id === rowId
          ? {
              ...row,
              dataType: nextType,
              defaultValue: getDefaultValueByType(nextType),
            }
          : row,
      ),
    )
  }

  const updateField = (rowId: string, field: EditableField, value: string) => {
    setRows((current) =>
      current.map((row) =>
        row.id === rowId
          ? {
              ...row,
              [field]: value,
            }
          : row,
      ),
    )
  }

  return {
    state: {
      rows,
      selectedRowId,
    },
    actions: {
      addRow,
      deleteRow,
      selectRow: setSelectedRowId,
      changeDataType,
      updateField,
    },
  }
}
