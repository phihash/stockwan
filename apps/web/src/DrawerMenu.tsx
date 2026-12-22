import { useRef } from 'react'

export default function DrawerMenu() {
  const menu = useRef<HTMLDialogElement>(null)

  function toggleMenu() {
    const dialog = menu.current!
    const closing = dialog.open
    if (!closing) dialog.showModal()

    const options: KeyframeAnimationOptions = {
      duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
      easing: 'cubic-bezier(.22, .8, .3, 1)',
    }
    const panel = dialog.querySelector('nav')!
    const from = closing ? getComputedStyle(panel).transform : 'translateX(-100%)'
    const shade = closing ? getComputedStyle(dialog).backgroundColor : 'transparent'
    dialog.animate({ backgroundColor: [shade, closing ? 'transparent' : 'rgb(0 0 0 / 35%)'] }, options)
    const slide = panel.animate({ transform: [from, closing ? 'translateX(-100%)' : 'none'] }, options)
    if (closing) slide.finished.then(() => dialog.close())
  }

  return (
    <>
      <button
        aria-label="メニューを開く"
        aria-haspopup="dialog"
        onClick={toggleMenu}
        className="absolute top-3 left-3 grid size-12 place-items-center rounded-full hover:bg-gray-100"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 5h18M3 12h18M3 19h18" />
        </svg>
      </button>

      <dialog
        ref={menu}
        aria-label="メニュー"
        onCancel={event => {
          event.preventDefault()
          toggleMenu()
        }}
        onClick={event => {
          if (event.target === event.currentTarget) toggleMenu()
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-black/35 backdrop:bg-transparent"
      >
        <nav className="min-h-full w-4/5 max-w-xs bg-white p-4">
          <div className="mb-6 flex items-center justify-between pl-3">
            <span className="font-round text-lg font-black">ストックワン</span>
            <button
              aria-label="メニューを閉じる"
              onClick={toggleMenu}
              className="grid size-11 place-items-center rounded-full hover:bg-gray-100"
            >
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <button
            aria-current="page"
            onClick={toggleMenu}
            className="w-full rounded-xl bg-emerald-50 p-4 text-left font-bold text-emerald-800"
          >
            ホーム
          </button>
          <a className="mt-1 block rounded-xl p-4 hover:bg-gray-100" href="https://line.me/R/ti/p/%40661ssxeq">
            LINE公式アカウント
          </a>
        </nav>
      </dialog>
    </>
  )
}
