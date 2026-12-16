# Nexora — Learning OS

Nexora is a personal learning workspace for organizing study, maintaining focus, and tracking academic progress. Its Portuguese-language interface brings planning tools and learning activities together in one React application.

## Product areas

- **Home dashboard** — study overview, upcoming activities, and progress indicators.
- **Strategy and journal** — spaces for structuring study plans and recording reflections.
- **Focus mode** — a dedicated view for focused work sessions.
- **Calendar and planner** — tools for organizing activities over time.
- **Learning and graduation** — views for learning goals and academic milestones.
- **Radar and profile** — additional discovery and personal workspace views.

The repository contains a frontend prototype. It does not configure a production backend or AI service; interactive data is handled in the client application.

## Technology

- React 19 and JavaScript ES modules
- Vite 8
- React Router 7
- Zustand for client state
- Framer Motion for interface animation
- Lucide React icons
- idb-keyval for browser-side key-value storage
- Oxlint for linting

## Architecture

The `src/` directory separates the application shell and routing (`app/`), product modules (`features/`), shared UI (`components/`), visual foundations (`design-system/`), state (`stores/`), service helpers (`services/`), reusable hooks (`hooks/`), and sample or supporting data (`data/`).

## Run locally

```bash
npm install
npm run dev
```

Create a production build or preview it locally with:

```bash
npm run build
npm run preview
```

Run the configured lint checks with:

```bash
npm run lint
```

## Project status

Nexora is an evolving frontend project. Review the available modules and local configuration before assuming any external service or production integration is connected.
