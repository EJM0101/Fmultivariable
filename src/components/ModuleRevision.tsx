'use client'
import React, { useState } from 'react'

export default function ModuleRevision() {
  const [difficulte, setDifficulte] = useState(5)
  const [temps, setTemps] = useState(4) // heures
  const [comprehension, setComprehension] = useState(6)
  const [stress, setStress] = useState(3)
  const efficacite = 0.3*difficulte + 0.5*temps + 0.7*comprehension - 0.4*stress
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Assistant de révision</h3>
      <p className="text-sm text-slate-300 mb-3">E = 0.3*d + 0.5*t + 0.7*c - 0.4*s</p>
      <label className="block text-sm">Difficulté du cours (1-10)</label>
      <input type="number" value={difficulte} onChange={(e)=>setDifficulte(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Temps de révision (h)</label>
      <input type="number" value={temps} onChange={(e)=>setTemps(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Niveau de compréhension (1-10)</label>
      <input type="number" value={comprehension} onChange={(e)=>setComprehension(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Niveau de stress (1-10)</label>
      <input type="number" value={stress} onChange={(e)=>setStress(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Efficacité estimée :</div>
        <div className="text-2xl font-bold text-emerald-400">{efficacite.toFixed(1)}</div>
      </div>
    </div>
  )
}
