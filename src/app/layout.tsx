import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Fmultivariable',
  description: "Plateforme d'applications basées sur les fonctions à plusieurs variables",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-slate-950 text-slate-100 min-h-screen">
        <div className="max-w-6xl mx-auto p-4">
          <header className="flex items-center justify-between py-4">
            <h1 className="text-2xl font-bold">F<span className="text-emerald-400">multivariable</span></h1>
            <p className="text-sm text-slate-300">Fonctions de plusieurs variables appliquées à la vie réelle</p>
          </header>
          <main>{children}</main>
          <footer className="text-xs text-slate-400 text-center mt-8">© {new Date().getFullYear()} Fmultivariable</footer>
        </div>
      </body>
    </html>
  )
}
