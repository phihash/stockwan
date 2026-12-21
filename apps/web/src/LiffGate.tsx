import type { ReactNode } from 'react'
import { useLiff } from './hooks/useLiff'

export default function LiffGate({ children }: { children: ReactNode }) {
  const status = useLiff()

  if (status === 'loading') {
    return <p role="status" className="grid min-h-dvh place-items-center">起動中…</p>
  }

  if (status === 'error') {
    return (
      <main className="grid min-h-dvh place-content-center gap-4 p-6 text-center">
        <p role="alert">LINE連携を完了できませんでした。</p>
        <button className="rounded-xl bg-emerald-700 p-3 text-white" onClick={() => location.reload()}>
          もう一度試す
        </button>
      </main>
    )
  }

  return children
}
