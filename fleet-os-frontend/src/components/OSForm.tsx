'use client'
import { useForm, FormProvider } from 'react-hook-form'
import ProblemsFieldArray from './ProblemsFieldArray'
import { supabase } from '../lib/supabaseClient'

export default function OSForm(){
  const methods = useForm({ defaultValues: { problems: [] } })
  async function onSubmit(values:any){
    // create os_orders then problems and attachments
    const { data: os, error } = await supabase.from('os_orders').insert([{ status: 'open' }]).select().single()
    if(error) return alert(error.message)
    const osId = os.id
    // insert problems
    const problems = values.problems.map((p:any)=> ({ os_id: osId, description: p.description, sector: p.sector, sim: p.sim, nao: p.nao }))
    await supabase.from('os_problems').insert(problems)
    window.location.href = `/os/${osId}`
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <select {...methods.register('vehicle_id')} className="p-2 border">
            <option value="">Escolha veículo</option>
          </select>
          <input {...methods.register('date')} type="date" className="p-2 border" />
        </div>
        <ProblemsFieldArray />
        <div>
          <label>Peças trocadas</label>
          <input {...methods.register('replaced_parts')} className="w-full p-2 border" />
        </div>
        <div className="flex gap-2">
          <button className="py-2 px-4 bg-brand text-white rounded">Salvar OS</button>
          <a className="py-2 px-4 border rounded" href="#" onClick={(e)=>{e.preventDefault(); window.print()}}>Imprimir</a>
        </div>
      </form>
    </FormProvider>
  )
}
