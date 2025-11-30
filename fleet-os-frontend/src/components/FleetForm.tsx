'use client'
import { useForm } from 'react-hook-form'
import { supabase } from '../lib/supabaseClient'

export default function FleetForm(){
  const { register, handleSubmit } = useForm()
  async function onSubmit(data:any){
    const { error } = await supabase.from('fleets').insert([data])
    if(error) alert(error.message)
    else window.location.href = '/fleets'
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <input {...register('code')} placeholder="Código" className="w-full p-2 border rounded" />
      <input {...register('plate')} placeholder="Placa" className="w-full p-2 border rounded" />
      <input {...register('model')} placeholder="Modelo" className="w-full p-2 border rounded" />
      <button className="py-2 px-4 bg-brand text-white rounded">Salvar</button>
    </form>
  )
}
