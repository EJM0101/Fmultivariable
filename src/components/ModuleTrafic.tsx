'use client'
import React, { useState } from 'react'

export default function ModuleTrafic() {
  const [heure, setHeure] = useState(8)
  const [meteo, setMeteo] = useState(0) // 0=clair,1=pluie
  const [jour, setJour] = useState(2) // 1-7
  const [evenement, setEvenement] = useState(0) // 0=no,1=yes
  const trafic = 0.4*heure + 20*meteo + 5*jour + 15*evenement
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Prévision du trafic routier</h3>
      <p className="text-sm text-slate-300 mb-3">T = 0.4*h + 20*m + 5*d + 15*e (indice de densité)</p>
      <label className="block text-sm">Heure (0-23)</label>
      <input type="number" value={heure} onChange={(e)=>setHeure(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Météo (0=clair,1=pluie)</label>
      <input type="number" value={meteo} onChange={(e)=>setMeteo(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Jour (1-7)</label>
      <input type="number" value={jour} onChange={(e)=>setJour(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Événement proche (0/1)</label>
      <input type="number" value={evenement} onChange={(e)=>setEvenement(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Indice de trafic :</div>
        <div className="text-2xl font-bold text-emerald-400">{trafic.toFixed(1)}</div>
      </div>
    </div>
  )
}
