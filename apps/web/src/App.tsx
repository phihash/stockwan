import DrawerMenu from './DrawerMenu'
import ProfileIcon from './ProfileIcon'
import StockList from './StockList'

export default function App() {
  return (
    <div className="min-h-dvh bg-[#f5f8f7] text-slate-900">
      <header className="relative grid h-18 place-items-center border-b border-slate-200 bg-white">
        <DrawerMenu />
        <h1 className="font-round text-lg font-black tracking-wide">ストックワン</h1>
        <ProfileIcon />
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6 sm:p-8">
        <StockList />
      </main>
    </div>
  )
}
