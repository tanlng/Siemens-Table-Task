import type { CommitResult, DataType, VariableRow } from '../types/variable'

const INT_MIN = -2147483648
const INT_MAX = 2147483647

export function createRowId(): string {
  return `row-${crypto.randomUUID()}`
}

export function createEmptyRow(): VariableRow {
  return {
    id: createRowId(),
    name: '',
    dataType: '',
    defaultValue: '',
    comment: '',
  }
}

export function getDefaultValueByType(dataType: DataType): string {
  return dataType === 'BOOL' ? 'TRUE' : '0'
}

export function isNameUnique(
  rows: VariableRow[],
  candidate: string,
  currentRowId: string,
): boolean {
  const normalized = candidate.trim().toLowerCase()

  return !rows.some(
    (row) => row.id !== currentRowId && row.name.trim().toLowerCase() === normalized,
  )
}

export function validateName(
  rows: VariableRow[],
  candidate: string,
  currentRowId: string,
): CommitResult {
  const trimmed = candidate.trim()

  if (!trimmed) {
    return {
      ok: false,
      message: 'Name cannot be empty.',
    }
  }

  // if (!isNameUnique(rows, trimmed, currentRowId)) {
  //   return {
  //     ok: false,
  //     message: 'Name already exists',
  //   }
  // }

  return {
    ok: true,
    value: trimmed,
  }
}

export function preprocessValidationResult(
  rows: VariableRow[],
  candidate: string,
  result: CommitResult,
) {
  const trimmed = candidate.trim();
  const newName = getNameUnique(rows, trimmed);
  result.value = newName;
}

export function getNameUnique(
  rows: VariableRow[],
  trimmed: string,
)
{
  for(let i = 0; i < 1000; i++) {
    if (!isNameUnique(rows, trimmed, '')) {
      trimmed = `${trimmed}_${i}`;
    }
    else {
      return trimmed;
    }
  }
}


export function validateBoolDefaultValue(candidate: string): CommitResult {
  const normalized = candidate.trim().toUpperCase()

  if (normalized === 'TRUE' || normalized === 'FALSE') {
    return {
      ok: true,
      value: normalized,
    }
  }

  return {
    ok: false,
    message: 'BOOL values must be TRUE or FALSE.',
  }
}

export function validateIntDefaultValue(candidate: string): CommitResult {
  const trimmed = candidate.trim()

  if (!/^-?\d+$/.test(trimmed)) {
    return {
      ok: false,
      message: 'INT value must be an integer.',
    }
  }

  const parsed = Number(trimmed)

  if (!Number.isInteger(parsed) || parsed < INT_MIN || parsed > INT_MAX) {
    return {
      ok: false,
      message: 'INT value is out of 32-bit signed integer range.',
    }
  }

  return {
    ok: true,
    value: String(parsed),
  }
}

export function validateDefaultValue(
  row: VariableRow,
  candidate: string,
): CommitResult {
  if (row.dataType === 'BOOL') {
    return validateBoolDefaultValue(candidate)
  }

  if (row.dataType === 'INT') {
    return validateIntDefaultValue(candidate)
  }

  return {
    ok: false,
    message: 'Select a data type before editing the default value.',
  }
}
