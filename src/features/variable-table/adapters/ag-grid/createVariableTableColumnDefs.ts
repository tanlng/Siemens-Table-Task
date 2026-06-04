import type {
  ColDef,
  IErrorValidationParams,
  ValueFormatterParams,
  ValueSetterParams,
} from 'ag-grid-community'
import {
  getDefaultValueValidationErrors,
  getNameValidationErrors,
} from './variableTableValidation'
import {
  validateDefaultValue,
  validateName,
} from '../../domain/variableTable'
import type { DataType, EditableField, VariableRow } from '../../../../types/variable'

export interface CreateVariableTableColumnDefsOptions {
  rows: VariableRow[]
  onChangeDataType: (rowId: string, nextType: DataType) => void
  onUpdateField: (rowId: string, field: EditableField, value: string) => void
}

const dataTypeOptions: DataType[] = ['BOOL', 'INT']

export function createVariableTableColumnDefs({
  rows,
  onChangeDataType,
  onUpdateField,
}: CreateVariableTableColumnDefsOptions): ColDef<VariableRow>[] {
  return [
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
  ]
}
