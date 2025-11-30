import Link from 'next/link'

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r h-screen p-4">
      <div className="mb-6">
        <img src="/images.jpg" alt="logo" className="h-12 w-auto" />
      </div>
      <nav className="flex flex-col gap-2">
        <Link className="py-2 px-3 rounded hover:bg-gray-100" href="/">Dashboard</Link>
        <Link className="py-2 px-3 rounded hover:bg-gray-100" href="/fleets">Frotas</Link>
        <Link className="py-2 px-3 rounded hover:bg-gray-100" href="/os">Ordens de Serviço</Link>
        <Link className="py-2 px-3 rounded hover:bg-gray-100" href="/notifications">Notificações</Link>
      </nav>
    </aside>
  )
}
