import {
  getDefaultValueByType,
  validateBoolDefaultValue,
  validateDefaultValue,
  validateIntDefaultValue,
  validateName,
} from './variableTable'
import type { VariableRow } from '../../../types/variable'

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

describe('variableTable domain rules', () => {
  it('returns the default value for each supported data type', () => {
    expect(getDefaultValueByType('BOOL')).toBe('TRUE')
    expect(getDefaultValueByType('INT')).toBe('0')
  })

  it('rejects empty names', () => {
    const result = validateName([createRow()], '   ', 'row-1')
    expect(result).toEqual({
      ok: false,
      message: 'Name cannot be empty.',
    })
  })

  it('rejects duplicate names case-insensitively', () => {
    const rows = [createRow(), createRow({ id: 'row-2', name: 'Counter' })]
    const result = validateName(rows, 'counter', 'row-1')

    expect(result).toEqual({
      ok: false,
      message: 'Name already exists',
    })
  })

  it('accepts unique names and trims whitespace', () => {
    const rows = [createRow(), createRow({ id: 'row-2', name: 'Counter' })]
    const result = validateName(rows, '  NewTask  ', 'row-1')

    expect(result).toEqual({
      ok: true,
      value: 'NewTask',
    })
  })

  it('normalizes bool values to uppercase', () => {
    const result = validateBoolDefaultValue('false')
    expect(result).toEqual({
      ok: true,
      value: 'FALSE',
    })
  })

  it('rejects unsupported bool values', () => {
    const result = validateBoolDefaultValue('yes')
    expect(result).toEqual({
      ok: false,
      message: 'BOOL values must be TRUE or FALSE.',
    })
  })

  it('accepts valid 32-bit signed integers', () => {
    expect(validateIntDefaultValue('42')).toEqual({
      ok: true,
      value: '42',
    })

    expect(validateIntDefaultValue('-2147483648')).toEqual({
      ok: true,
      value: '-2147483648',
    })
  })

  it('rejects non-integer and out-of-range int values', () => {
    expect(validateIntDefaultValue('3.14')).toEqual({
      ok: false,
      message: 'INT value must be an integer.',
    })

    expect(validateIntDefaultValue('2147483648')).toEqual({
      ok: false,
      message: 'INT value is out of 32-bit signed integer range.',
    })
  })

  it('routes default value validation based on row data type', () => {
    const boolResult = validateDefaultValue(createRow({ dataType: 'BOOL' }), 'true')
    expect(boolResult).toEqual({
      ok: true,
      value: 'TRUE',
    })

    const intResult = validateDefaultValue(
      createRow({ dataType: 'INT', defaultValue: '0' }),
      '123',
    )
    expect(intResult).toEqual({
      ok: true,
      value: '123',
    })
  })

  it('rejects default value edits before data type selection', () => {
    const result = validateDefaultValue(
      createRow({ dataType: '', defaultValue: '' }),
      '123',
    )

    expect(result).toEqual({
      ok: false,
      message: 'Select a data type before editing the default value.',
    })
  })
})
