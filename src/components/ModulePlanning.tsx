'use client'
import React, { useState } from 'react'

export default function ModulePlanning() {
  const [employes, setEmployes] = useState(10)
  const [heures, setHeures] = useState(8)
  const [fatigue, setFatigue] = useState(3) // 1-10
  const [productiviteInd, setProductiviteInd] = useState(7) // 1-10
  const productiviteTot = 0.5*employes*heures - 2*fatigue + 3*productiviteInd
  return (
    <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
      <h3 className="text-lg font-semibold mb-2">Optimisation du planning de travail</h3>
      <p className="text-sm text-slate-300 mb-3">Prod = 0.5*n*H - 2*f + 3*p (indice)</p>
      <label className="block text-sm">Nombre d'employés</label>
      <input type="number" value={employes} onChange={(e)=>setEmployes(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Heures par employé</label>
      <input type="number" value={heures} onChange={(e)=>setHeures(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Niveau de fatigue (1-10)</label>
      <input type="number" value={fatigue} onChange={(e)=>setFatigue(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-2 bg-slate-950" />
      <label className="block text-sm">Productivité individuelle (1-10)</label>
      <input type="number" value={productiviteInd} onChange={(e)=>setProductiviteInd(Number(e.target.value))} className="w-full rounded px-2 py-1 mb-3 bg-slate-950" />
      <div className="mt-3 p-3 bg-slate-950/40 rounded">
        <div className="text-xs text-slate-300">Productivité totale estimée :</div>
        <div className="text-2xl font-bold text-emerald-400">{productiviteTot.toFixed(1)}</div>
      </div>
    </div>
  )
}
