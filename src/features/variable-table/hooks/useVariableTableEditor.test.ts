import { act, renderHook } from '@testing-library/react'
import { useVariableTableEditor } from './useVariableTableEditor'

describe('useVariableTableEditor', () => {
  it('adds a blank row and selects it', () => {
    const { result } = renderHook(() => useVariableTableEditor())

    act(() => {
      result.current.actions.addRow()
    })

    expect(result.current.state.rows).toHaveLength(1)
    expect(result.current.state.rows[0]).toMatchObject({
      name: '',
      dataType: '',
      defaultValue: '',
      comment: '',
    })
    expect(result.current.state.selectedRowId).toBe(result.current.state.rows[0].id)
  })

  it('resets default value when data type changes', () => {
    const { result } = renderHook(() => useVariableTableEditor())

    act(() => {
      result.current.actions.addRow()
    })

    const rowId = result.current.state.rows[0].id

    act(() => {
      result.current.actions.changeDataType(rowId, 'BOOL')
    })

    expect(result.current.state.rows[0]).toMatchObject({
      dataType: 'BOOL',
      defaultValue: 'TRUE',
    })

    act(() => {
      result.current.actions.changeDataType(rowId, 'INT')
    })

    expect(result.current.state.rows[0]).toMatchObject({
      dataType: 'INT',
      defaultValue: '0',
    })
  })

  it('updates editable field values', () => {
    const { result } = renderHook(() => useVariableTableEditor())

    act(() => {
      result.current.actions.addRow()
    })

    const rowId = result.current.state.rows[0].id

    act(() => {
      result.current.actions.updateField(rowId, 'name', 'Start')
      result.current.actions.updateField(rowId, 'comment', 'system start')
    })

    expect(result.current.state.rows[0]).toMatchObject({
      name: 'Start',
      comment: 'system start',
    })
  })
})
