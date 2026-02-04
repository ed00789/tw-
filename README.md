# Vinted Pulse

Plateforme SaaS d’achat-revente inspirée de Vinted, avec scraping non intrusif, dashboard moderne et achat assisté.

## Structure

```
backend/   # API Node.js + Express + Playwright
frontend/  # Next.js + Tailwind (UI dashboard)
```

## Fonctionnalités

- Scraping via Playwright depuis un lien Vinted fourni par l’utilisateur.
- Dashboard annonces avec filtres, tri et cartes produits.
- Achat rapide assisté (redirection vers Vinted, aucun contournement).
- Auth email/password + sauvegarde de recherches.
- Admin panel (logs scraping, users, fréquence).

## Installation

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Variables d’environnement

Voir `.env.example` pour la liste complète.

## Scripts scraping

- Endpoint manuel: `POST /api/listings/scrape`
- Scheduler: `SCRAPE_CRON` + `SCRAPE_URLS` (liste de liens séparés par des virgules)

## Conformité Vinted

Le scraping utilise Playwright en mode headless, sans bypass de login, et respecte les CGU. L’achat assisté redirige simplement l’utilisateur.
