'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { supabase } from '../../lib/supabaseClient'

const schema = z.object({ email: z.string().email(), password: z.string().min(6) })

export default function LoginPage(){
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) })

  async function onSubmit(data:any){
    const { error } = await supabase.auth.signInWithPassword(data)
    if(error) alert(error.message)
    else window.location.href = '/'
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h2 className="text-2xl font-bold mb-4">Entrar</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register('email')} placeholder="email" className="w-full p-2 border rounded" />
        <input {...register('password')} type="password" placeholder="senha" className="w-full p-2 border rounded" />
        <button className="w-full py-2 bg-brand text-white rounded">Entrar</button>
      </form>
    </div>
  )
}
