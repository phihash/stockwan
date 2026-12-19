import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const liffId = import.meta.env.VITE_LIFF_ID?.trim()
if (liffId) {
  import('@line/liff')
    .then(({ default: liff }) => liff.init({ liffId }))
    .catch(() => console.error('LIFFの初期化に失敗しました。LIFF IDとエンドポイントURLを確認してください。'))
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
