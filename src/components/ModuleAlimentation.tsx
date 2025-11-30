'use client'
import React, { useState } from 'react'

export default function ModuleAlimentation() {
  const [x, setX] = useState(1)
  const [y, setY] = useState(70)
  const [z, setZ] = useState(0)
  const [w, setW] = useState(8)
  const score = 0.5*x + 0.2*y - 0.3*z + 0.4*w
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Recommandation alimentaire personnalisée</h3>
      <p className="text-sm text-slate-300 mb-3">S = 0.5x + 0.2y - 0.3z + 0.4w</p>
      <label className="block text-sm">Activité physique (h/j)</label>
      <input type="number" value={x} onChange={(e)=>setX(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Poids (kg)</label>
      <input type="number" value={y} onChange={(e)=>setY(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Indice de pathologie (0=aucune)</label>
      <input type="number" value={z} onChange={(e)=>setZ(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Préférence culturelle (0-10)</label>
      <input type="number" value={w} onChange={(e)=>setW(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Score nutritionnel :</div>
        <div className="text-2xl font-bold text-emerald-400">{score.toFixed(2)}</div>
      </div>
    </div>
  )
}
