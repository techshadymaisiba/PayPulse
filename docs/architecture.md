# PayPulse architecture

## Phase 1 boundaries

The repository is split into two independently runnable applications:

- `backend/`: Django project and API configuration.
- `frontend/`: React application built with Vite.

The browser communicates with Django through JSON REST endpoints. The frontend must not be treated as an authority for financial calculations.

## Planned backend responsibilities

- Django models persist users and audit records.
- DRF serializers validate incoming data and control API representations.
- A domain service calculates expected net, variance, and audit status using `Decimal`.
- DRF permissions enforce record ownership.
- Summary and reporting endpoints aggregate only the authenticated user's records.

## Planned frontend responsibilities

- React owns navigation, forms, filters, and presentation state.
- Bootstrap 5 provides the responsive layout foundation.
- Custom CSS design tokens establish the PayPulse editorial visual identity.
- API modules isolate HTTP communication from page components.
- The interface displays server-returned calculations after every save.

## Design direction

Editorial finance: typography-led hierarchy, restrained colour, generous but economical whitespace, fine separators, tabular financial figures, and dense but readable data presentation. Light and dark themes are supported by CSS variables.

## Security principles

- Secrets remain in backend environment variables.
- Frontend `VITE_*` values are public configuration only.
- CORS is restricted to configured local frontend origins in development.
- Production deployment must use HTTPS, secure cookies, explicit allowed hosts, and a production database.
