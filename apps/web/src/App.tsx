import DrawerMenu from './DrawerMenu'
import ProfileIcon from './ProfileIcon'

export default function App() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <DrawerMenu />
      <ProfileIcon />
      <h1 className="text-2xl font-bold sm:text-3xl">ストックワン</h1>
    </main>
  )
}
