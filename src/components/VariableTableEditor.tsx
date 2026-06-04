import type { ReactNode } from 'react'

interface VariableTableEditorProps {
  toolbar: ReactNode
  children: ReactNode
}

export function VariableTableEditor({
  toolbar,
  children,
}: VariableTableEditorProps) {
  return (
    <section className="editor-shell">
      <div className="editor-toolbar">
        <div className="toolbar-actions">{toolbar}</div>
      </div>

      {children}
    </section>
  )
}
