# Fmultivariable — Plateforme

Ce dépôt contient la plateforme **Fmultivariable**, une application Next.js + TypeScript + Tailwind
qui regroupe plusieurs modules démontrant l'utilisation des **fonctions à plusieurs variables**
dans des situations réelles (énergie, alimentation, marché, trafic, agriculture, inondation, planning,
révision, e-commerce).

---

## Contenu du projet
- `src/app/page.tsx` : page principale avec le menu des modules.
- `src/components/` : composants pour chaque module :
  - `ModuleElectricite`, `ModuleAlimentation`, `ModulePrixMarche`,
  - `ModuleTrafic`, `ModuleAgri`, `ModuleInondation`,
  - `ModulePlanning`, `ModuleRevision`, `ModuleEcommerce`.
- `src/app/layout.tsx` et `src/styles/globals.css` : mise en page et styles.

---

## Comment exécuter
1. `npm install`
2. `npm run dev`
3. Ouvrir `http://localhost:3000`
4. Pour déployer : push sur GitHub puis importer le projet sur Vercel.

---

# Partie mémoire — Fonctions de plusieurs variables

## Introduction
Les **fonctions de plusieurs variables** sont des relations qui associent à chaque couple (ou n-uplet) de valeurs une
valeur de sortie. Elles servent à modéliser des phénomènes dépendant de plusieurs facteurs simultanément.

Exemple général : \( f(x,y) \) ou \( f(x,y,z) \).

---

## Modèles mathématiques utilisés (exemples de la plateforme)

### 1) Consommation d'électricité
**Modèle** : \( E(x,y,z) = 0.2x + 0.8y + 0.1z \)  
- \(x\) : température extérieure (°C)  
- \(y\) : nombre d'appareils en marche  
- \(z\) : heure de la journée (0–23)  

**Interprétation** : coefficients choisis pour illustrer l'influence relative des variables.

### 2) Alimentation personnalisée
**Modèle** : \( S(x,y,z,w) = 0.5x + 0.2y - 0.3z + 0.4w \)  
- \(x\) : activité (h/j)  
- \(y\) : poids (kg)  
- \(z\) : pathologie (indice)  
- \(w\) : préférence culturelle (0–10)

### 3) Prix au marché
**Modèle** : \( P(x,y,z,w) = 0.7x + 0.1y + 0.5z + 1.0w \)  
- \(x\) : prix d'achat chez le grossiste  
- \(y\) : demande estimée  
- \(z\) : jour de la semaine  
- \(w\) : saison (0/1)

### 4) Trafic routier
**Modèle** : \( T(h,m,d,e) = 0.4h + 20m + 5d + 15e \)  
- \(h\) : heure  
- \(m\) : météo (0 clair / 1 pluie)  
- \(d\) : jour de la semaine  
- \(e\) : événement local (0/1)

### 5) Santé des plantes (agriculture)
**Modèle** : \( S(h,t,p,l) = 0.3h + 0.4t - 5p + 2l \)  
- \(h\) : humidité (%)  
- \(t\) : température (°C)  
- \(p\) : type de plante (indice)  
- \(l\) : heures de lumière / jour

### 6) Risque d'inondation
**Modèle** : \( R(p,a,d,dist) = 0.6p - 2a - 5d + 0.01\cdot dist \)  
- \(p\) : hauteur de pluie (mm)  
- \(a\) : altitude (m)  
- \(d\) : qualité du drainage (1-10)  
- \(dist\) : distance au fleuve (m)

### 7) Planning de travail
**Modèle** : \( Prod(n,H,f,p) = 0.5 n H - 2 f + 3 p \)  
- \(n\) : nombre d'employés  
- \(H\) : heures par employé  
- \(f\) : niveau de fatigue  
- \(p\) : productivité individuelle

### 8) Assistant de révision
**Modèle** : \( E(d,t,c,s) = 0.3 d + 0.5 t + 0.7 c - 0.4 s \)  
- \(d\) : difficulté du cours  
- \(t\) : temps de révision (h)  
- \(c\) : niveau de compréhension  
- \(s\) : niveau de stress

### 9) E-commerce
**Modèle** (approx.) : \( V(p,s,v,cv) \approx v \times (cv/100) \times (1 - p/100) \)  
- \(p\) : prix  
- \(s\) : stock  
- \(v\) : visiteurs / jour  
- \(cv\) : taux de conversion (%)

---

## Graphes (Graphe d'une fonction)
Le **graphe** d'une fonction \( f(x,y) \) est l'ensemble des points \( (x,y,z) \) tels que \( z = f(x,y) \).
Visuellement c'est une surface 3D. Par exemple, pour \( E(x,y) = 10 + 0.5x + 0.05y \) le graphe est un plan incliné.

### Comment représenter
- Utiliser des visualisations 3D (Plotly, three.js) ou des projections (surface heatmap).
- Pour le mémoire, montrer le graphe de la consommation en fonction de la température et du nombre d'appareils.

---

## Lignes de niveau (courbes de niveau)
Une **ligne de niveau** pour la valeur \( c \) est l'ensemble \( \{(x,y) : f(x,y) = c\} \).
Exemple : pour \( 10 + 0.5x + 0.05y = 20 \) on obtient une droite dans le plan \( (x,y) \).

### Utilité
- Lire rapidement les zones où la fonction prend des valeurs proches.
- Utilisé en topographie, météo, coût, etc.

---

## Normes
Une **norme** \( \|\cdot\| \) mesure la taille d'un vecteur. Dans \( \mathbb{R}^2 \) norme euclidienne :
\[ \| (x,y) \|_2 = \sqrt{x^2 + y^2} \]
Les normes servent à définir la distance entre points, continuité et convergence.

### Exemples d'utilisation
- Mesurer l'écart entre deux configurations (par ex. deux campagnes publicitaires).
- Critère d'optimisation (minimiser une norme d'erreur).

---

## Ouverts et fermés
- Un **ouvert** dans \(\mathbb{R}^n\) est un ensemble où chaque point a un voisinage entièrement contenu dans l'ensemble.
- Un **fermé** contient ses points limites.

### Pourquoi c'est important
- Permet d'étudier où une fonction est continue, où elle admet des dérivées, et poser des problèmes d'optimisation (ex : minimisation sur un compact).

---

## Suggestions pour le mémoire
1. **Introduction théorique** : définir fonctions multivariables, dérivées partielles, gradient, Hessien.
2. **Modèles** : expliquer chaque modèle de la plateforme et justification des coefficients (même s'ils sont heuristiques).
3. **Visualisations** : graphe 3D + lignes de niveau pour quelques modules clés (électricité, trafic).
4. **Optimisation** : démontrer comment trouver le maximum/minimum (ex: prix optimal) en utilisant gradient ou simple recherche sur grille.
5. **Expérimentations** : jeux de données synthétiques, tests, cas concrets (quartiers, produits locaux).
6. **Conclusion et perspectives** : améliorer les modèles avec apprentissage automatique.

---

## Licence
MIT - libre d'utilisation pour projet académique.
