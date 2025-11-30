'use client'
import React, { useState } from 'react'

export default function ModuleInondation() {
  const [pluie, setPluie] = useState(100) // mm
  const [altitude, setAltitude] = useState(10) // m
  const [drainage, setDrainage] = useState(5) // 1-10
  const [distance, setDistance] = useState(500) // m to river
  const risque = 0.6*pluie - 2*altitude - 5*drainage + 0.01*distance
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Calculateur de risque d'inondation</h3>
      <p className="text-sm text-slate-300 mb-3">R = 0.6*p - 2*a - 5*d + 0.01*dist (plus élevé = plus risqué)</p>
      <label className="block text-sm">Hauteur des pluies (mm)</label>
      <input type="number" value={pluie} onChange={(e)=>setPluie(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Altitude du quartier (m)</label>
      <input type="number" value={altitude} onChange={(e)=>setAltitude(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Qualité du drainage (1-10)</label>
      <input type="number" value={drainage} onChange={(e)=>setDrainage(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Distance au fleuve (m)</label>
      <input type="number" value={distance} onChange={(e)=>setDistance(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Score de risque :</div>
        <div className="text-2xl font-bold text-emerald-400">{risque.toFixed(1)}</div>
      </div>
    </div>
  )
}
