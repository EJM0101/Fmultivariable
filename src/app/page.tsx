'use client'
import React, { useState } from 'react'
import ModuleElectricite from '../components/ModuleElectricite'
import ModuleAlimentation from '../components/ModuleAlimentation'
import ModulePrixMarche from '../components/ModulePrixMarche'
import ModuleTrafic from '../components/ModuleTrafic'
import ModuleAgri from '../components/ModuleAgri'
import ModuleInondation from '../components/ModuleInondation'
import ModulePlanning from '../components/ModulePlanning'
import ModuleRevision from '../components/ModuleRevision'
import ModuleEcommerce from '../components/ModuleEcommerce'

const modules = [
  { id: 'electricite', label: 'Consommation d\'électricité' },
  { id: 'alimentation', label: 'Alimentation personnalisée' },
  { id: 'prixMarche', label: 'Prix marché local' },
  { id: 'trafic', label: 'Prévision du trafic' },
  { id: 'agri', label: 'Santé des plantes' },
  { id: 'inondation', label: 'Risque d\'inondation' },
  { id: 'planning', label: 'Planning de travail' },
  { id: 'revision', label: 'Assistant de révision' },
  { id: 'ecommerce', label: 'E-commerce intelligent' },
]

export default function Page() {
  const [active, setActive] = useState('electricite')
  return (
    <div className="grid md:grid-cols-[220px,1fr] gap-6">
      <aside className="p-4 bg-slate-900/60 rounded-lg border border-slate-800">
        <h2 className="font-semibold mb-3">Modules</h2>
        <div className="space-y-2">
          {modules.map((m) => (
            <button key={m.id} onClick={() => setActive(m.id)} className={`w-full text-left p-2 rounded ${active===m.id? 'bg-emerald-500 text-slate-950':'hover:bg-slate-800'}`}>
              {m.label}
            </button>
          ))}
        </div>
      </aside>
      <section>
        {active==='electricite' && <ModuleElectricite />}
        {active==='alimentation' && <ModuleAlimentation />}
        {active==='prixMarche' && <ModulePrixMarche />}
        {active==='trafic' && <ModuleTrafic />}
        {active==='agri' && <ModuleAgri />}
        {active==='inondation' && <ModuleInondation />}
        {active==='planning' && <ModulePlanning />}
        {active==='revision' && <ModuleRevision />}
        {active==='ecommerce' && <ModuleEcommerce />}
      </section>
    </div>
  )
}
