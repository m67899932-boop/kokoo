'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import Link from 'next/link'

export default function FleetsPage(){
  const [fleets, setFleets] = useState<any[]>([])
  useEffect(()=>{ fetchFleets() },[])
  async function fetchFleets(){
    const { data } = await supabase.from('fleets').select('*').order('code')
    setFleets(data||[])
  }
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl">Frotas</h2>
        <Link href="/fleets/new" className="py-2 px-3 bg-brand text-white rounded">Nova Frota</Link>
      </div>
      <div className="bg-white shadow rounded p-4">
        <table className="w-full">
          <thead><tr><th>Code</th><th>Placa</th><th>Modelo</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {fleets.map(f=> (
              <tr key={f.id} className="border-t"><td>{f.code}</td><td>{f.plate}</td><td>{f.model}</td><td>{f.status}</td><td><Link href={`/fleets/${f.id}`}>Abrir</Link></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
