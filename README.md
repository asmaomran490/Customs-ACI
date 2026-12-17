# Bayan ACI Customs Workspace

Vite + React + TypeScript workspace for the Bayan ACI customs prototypes.

The React landing page links to two self-contained interactive demos:

- **Customs back office** — officer, supervisor, manager, and administrator workflows.
- **Customer portal** — client registration and company-service workflows.

The original demo pages live in `public/prototypes/` and remain directly accessible at `/Customs-ACI/prototypes/back-office.html` and `/Customs-ACI/prototypes/customer-portal.html` on GitHub Pages.

## Development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Tailwind CSS is available through the Vite plugin. The React workspace uses Lucide icons; the standalone demos need no build step.

GitHub Pages is deployed from `main` by the workflow in `.github/workflows/deploy.yml`.

All demo records are illustrative. Changes stay in the browser and are not submitted to a customs system.

All records are illustrative demo data. The prototype does not connect to a customs system or persist changes.
