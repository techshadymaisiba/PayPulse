# Development workflow

## Branching

Use `main` for stable work and short-lived feature branches for each phase.

Example:

```bash
git switch -c chore/phase-1-project-foundation
```

## Phase 1 verification

Backend:

```bash
cd backend
python manage.py check
```

Frontend:

```bash
cd frontend
npm install
npm run build
```

## Suggested Phase 1 commits

1. `Initialize PayPulse repository structure`
2. `Configure Django project and environment settings`
3. `Set up React application with Vite and Bootstrap`
4. `Establish PayPulse editorial design tokens`
5. `Add project architecture and development documentation`

Create each commit only after the corresponding files exist and the relevant checks pass.
