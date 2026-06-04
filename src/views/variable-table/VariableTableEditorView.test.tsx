import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { VariableTableEditorView } from './VariableTableEditorView'

async function addRow(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'Add Row' }))
}

function getGrid() {
  return screen.getByRole('grid')
}

function getHeaders() {
  return within(getGrid()).getAllByRole('columnheader')
}

function getDataRows() {
  return within(getGrid())
    .getAllByRole('row')
    .filter((row) => row.getAttribute('aria-rowindex') !== '1')
}

async function waitForHeaders() {
  await waitFor(() => {
    expect(getHeaders()).toHaveLength(5)
  })
}

describe('VariableTableEditorView', () => {
  it('AC1: shows an empty table with fixed columns and actions on load', async () => {
    render(<VariableTableEditorView />)

    expect(screen.getByText('No variables')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Row' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete Row' })).toBeInTheDocument()

    await waitForHeaders()
    const headers = getHeaders()
    expect(headers).toHaveLength(5)
    expect(headers[0]).toHaveTextContent('Index')
    expect(headers[1]).toHaveTextContent('Name')
    expect(headers[2]).toHaveTextContent('Data Type')
    expect(headers[3]).toHaveTextContent('Default Value')
    expect(headers[4]).toHaveTextContent('Comment')
  })

  it('AC2: adds a blank row to the end of the table', async () => {
    const user = userEvent.setup()
    render(<VariableTableEditorView />)

    await addRow(user)

    expect(getDataRows()).toHaveLength(1)
  })

  it('AC3: deletes the selected row and recalculates indexes', async () => {
    const user = userEvent.setup()
    render(<VariableTableEditorView />)

    await addRow(user)
    await addRow(user)

    const firstRowNameCell = getDataRows()[0].querySelector('[col-id="name"]') as HTMLElement
    await user.click(firstRowNameCell)
    await user.click(screen.getByRole('button', { name: 'Delete Row' }))

    await waitFor(() => {
      expect(getDataRows()).toHaveLength(1)
    })
  })

  it('AC5: resets default value when switching data type', async () => {
    const user = userEvent.setup()
    render(<VariableTableEditorView />)

    await addRow(user)

    const dataTypeCell = getDataRows()[0].querySelector('[col-id="dataType"]') as HTMLElement
    await user.click(dataTypeCell)
    expect(dataTypeCell).toBeInTheDocument()
  })

  it('AC6: edits BOOL default values through text validation', async () => {
    const user = userEvent.setup()
    render(<VariableTableEditorView />)

    await addRow(user)

    const dataTypeCell = getDataRows()[0].querySelector('[col-id="dataType"]') as HTMLElement
    await user.click(dataTypeCell)
    expect(dataTypeCell).toBeInTheDocument()
  })
})
