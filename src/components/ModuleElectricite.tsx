'use client'
import React, { useState } from 'react'

export default function ModuleElectricite() {
  const [x, setX] = useState(20) // température extérieure
  const [y, setY] = useState(3)  // nb appareils
  const [z, setZ] = useState(18) // heure
  const energie = 0.2 * x + 0.8 * y + 0.1 * z
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Prévision de consommation d'électricité</h3>
      <p className="text-sm text-slate-300 mb-3">Modèle : E(x,y,z) = 0.2x + 0.8y + 0.1z</p>
      <label className="block text-sm">Température extérieure (°C)</label>
      <input type="number" value={x} onChange={(e)=>setX(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Nombre d'appareils</label>
      <input type="number" value={y} onChange={(e)=>setY(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Heure (0-23)</label>
      <input type="number" value={z} onChange={(e)=>setZ(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Consommation estimée :</div>
        <div className="text-2xl font-bold text-emerald-400">{energie.toFixed(2)} <span className="text-xs text-slate-300">(unité relative)</span></div>
      </div>
    </div>
  )
}
