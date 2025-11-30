'use client'
import { useFieldArray, useFormContext } from 'react-hook-form'

export default function ProblemsFieldArray(){
  const { control, register } = useFormContext()
  const { fields, append, remove } = useFieldArray({ name: 'problems', control })
  return (
    <div className="space-y-3">
      {fields.map((f, idx)=> (
        <div key={f.id} className="p-3 border rounded">
          <div className="flex gap-2">
            <input {...register(`problems.${idx}.description`)} placeholder="Descrição" className="flex-1 p-2 border" />
            <select {...register(`problems.${idx}.sector`)} className="p-2 border">
              <option value="mecanica">Mecânica</option>
              <option value="borracharia">Borracharia</option>
              <option value="eletrica">Elétrica</option>
              <option value="funilaria">Funilaria</option>
              <option value="outros">Outros</option>
            </select>
          </div>
          <div className="flex gap-2 mt-2">
            <label><input type="checkbox" {...register(`problems.${idx}.sim`)} /> Sim</label>
            <label><input type="checkbox" {...register(`problems.${idx}.nao`)} /> Não</label>
            <button type="button" onClick={()=>remove(idx)} className="ml-auto text-sm text-red-600">Remover</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={()=>append({ description: '', sector: 'mecanica', sim:false, nao:false })} className="py-2 px-3 border rounded">Adicionar problema</button>
    </div>
)
}
