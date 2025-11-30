import NotificationBell from './NotificationBell'

export default function Header(){
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <h1 className="text-xl font-semibold">Oficina - Painel</h1>
      <div className="flex items-center gap-4">
        <NotificationBell />
        <div className="rounded-full bg-gray-200 w-8 h-8 flex items-center justify-center">M</div>
      </div>
    </header>
  )
}
