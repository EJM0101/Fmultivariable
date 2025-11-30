'use client'
import React, { useState } from 'react'

export default function ModuleAgri() {
  const [humidite, setHumidite] = useState(50)
  const [temperature, setTemperature] = useState(25)
  const [typePlante, setTypePlante] = useState(1) // 1=maize,2=manioc...
  const [lumiere, setLumiere] = useState(8) // heures
  const sante = 0.3*humidite + 0.4*temperature - 5*typePlante + 2*lumiere
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Santé des plantes</h3>
      <p className="text-sm text-slate-300 mb-3">S = 0.3*h + 0.4*t - 5*p + 2*l (indice de santé)</p>
      <label className="block text-sm">Humidité du sol (%)</label>
      <input type="number" value={humidite} onChange={(e)=>setHumidite(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Température (°C)</label>
      <input type="number" value={temperature} onChange={(e)=>setTemperature(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Type de plante (1,2,...)</label>
      <input type="number" value={typePlante} onChange={(e)=>setTypePlante(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Heures de lumière / jour</label>
      <input type="number" value={lumiere} onChange={(e)=>setLumiere(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Indice de santé :</div>
        <div className="text-2xl font-bold text-emerald-400">{sante.toFixed(1)}</div>
      </div>
    </div>
  )
}
