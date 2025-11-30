'use client'
import React, { useState } from 'react'

export default function ModulePrixMarche() {
  const [x, setX] = useState(1000)
  const [y, setY] = useState(50)
  const [z, setZ] = useState(3)
  const [w, setW] = useState(1)
  const prix = 0.7*x + 0.1*y + 0.5*z + 1.0*w
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Prix optimal au marché</h3>
      <p className="text-sm text-slate-300 mb-3">P = 0.7x + 0.1y + 0.5z + 1.0w</p>
      <label className="block text-sm">Prix grossiste (CDF)</label>
      <input type="number" value={x} onChange={(e)=>setX(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Demande (clients/jour)</label>
      <input type="number" value={y} onChange={(e)=>setY(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Jour de la semaine (1-7)</label>
      <input type="number" value={z} onChange={(e)=>setZ(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Saison (0=sèche,1=pluie)</label>
      <input type="number" value={w} onChange={(e)=>setW(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Prix conseillé :</div>
        <div className="text-2xl font-bold text-emerald-400">{Math.round(prix)} <span className="text-xs text-slate-300">CDF</span></div>
      </div>
    </div>
  )
}
