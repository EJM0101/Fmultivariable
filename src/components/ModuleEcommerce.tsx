'use client'
import React, { useState } from 'react'

export default function ModuleEcommerce() {
  const [prix, setPrix] = useState(20)
  const [stock, setStock] = useState(100)
  const [visiteurs, setVisiteurs] = useState(500)
  const [tauxConversion, setTauxConversion] = useState(2) // percent
  const ventes = Math.max(0, (visiteurs * (tauxConversion/100)) * (100 - prix)/100)
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Optimisation e-commerce</h3>
      <p className="text-sm text-slate-300 mb-3">Ventes ≈ visiteurs*(taux%) * facteur_prix</p>
      <label className="block text-sm">Prix (monnaie)</label>
      <input type="number" value={prix} onChange={(e)=>setPrix(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Stock disponible</label>
      <input type="number" value={stock} onChange={(e)=>setStock(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Visiteurs (jour)</label>
      <input type="number" value={visiteurs} onChange={(e)=>setVisiteurs(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Taux de conversion (%)</label>
      <input type="number" value={tauxConversion} onChange={(e)=>setTauxConversion(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Ventes estimées :</div>
        <div className="text-2xl font-bold text-emerald-400">{Math.min(stock, Math.round(ventes))} <span className="text-xs text-slate-300">unités / jour</span></div>
      </div>
    </div>
  )
}
