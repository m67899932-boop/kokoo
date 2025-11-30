import { supabase } from '../../../../lib/supabaseClient'
export default async function PrintOS({ params }: any){
  const id = params.id
  const { data: os } = await supabase.from('os_orders').select('*').eq('id', id).single()
  const { data: problems } = await supabase.from('os_problems').select('*').eq('os_id', id)
  return (
    <div className="print-sheet p-8 max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <img src="/images.jpg" className="h-16" />
        <div className="text-right flex-1">
          <img src="/primarfimp.png" className="h-12 mx-auto" />
        </div>
      </div>
      <h1 className="title text-2xl text-center mb-4">ORDEM DE SERVIÇOS DE MANUTENÇÃO</h1>
      <p>OS Nº {os?.os_number} — Data: {os?.date}</p>
      <hr className="my-4" />
      <table className="w-full table-minimal">
        <thead><tr><th>Nº</th><th>Problema</th><th>Sim</th><th>Não</th></tr></thead>
        <tbody>
          {problems?.map((p:any,i:number)=>(
            <tr key={p.id}><td>{p.problem_number || (i+1)}</td><td>{p.description}</td><td>{p.sim? 'X':''}</td><td>{p.nao? 'X':''}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="mt-8">Peças trocadas: {os?.replaced_parts}</div>
      <div className="mt-12 text-right">Assinatura do mecânico: _______________________</div>
    </div>
  )
}
