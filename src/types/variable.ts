export type DataType = 'BOOL' | 'INT'

export type EditableField = 'name' | 'dataType' | 'defaultValue' | 'comment'

export interface VariableRow {
  id: string
  name: string
  dataType: DataType | ''
  defaultValue: string
  comment: string
}

export interface EditingCell {
  rowId: string
  field: EditableField
  originalValue: string
}

export interface CommitResult {
  ok: boolean
  value?: string
  message?: string
}
