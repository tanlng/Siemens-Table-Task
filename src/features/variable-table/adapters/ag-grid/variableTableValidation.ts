import type { IErrorValidationParams } from 'ag-grid-community'
import {
  validateDefaultValue,
  validateName,
} from '../../domain/variableTable'
import type { VariableRow } from '../../../../types/variable'

export function getNameValidationErrors(
  rows: VariableRow[],
  params: IErrorValidationParams<VariableRow, string>,
): string[] | null {
  const row = params.cellEditorParams.data

  if (!row) {
    return null
  }

  const result = validateName(rows, String(params.value ?? ''), row.id)
  return result.ok ? null : [result.message ?? 'Invalid name.']
}

export function getDefaultValueValidationErrors(
  params: IErrorValidationParams<VariableRow, string>,
): string[] | null {
  const row = params.cellEditorParams.data

  if (!row) {
    return null
  }

  const result = validateDefaultValue(row, String(params.value ?? ''))
  return result.ok ? null : [result.message ?? 'Invalid default value.']
}
