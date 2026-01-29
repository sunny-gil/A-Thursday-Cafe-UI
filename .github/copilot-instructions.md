# AI Coding Guidelines for A-Thursday Frontend

## Project Overview
This is an Angular 21 application with user authentication (email/password or mobile/OTP), product browsing, and user profile management. It communicates with a backend API at `http://localhost:5000/api/`.

## Architecture
- **Standalone Components**: All components are standalone with explicit imports (e.g., `src/app/pages/login/login.ts`).
- **Routing**: Routes defined in `src/app/app.routes.ts`, configured in `src/app/app.config.ts` with `provideRouter(routes)`.
- **Services**: Injectable services with `providedIn: 'root'` for singleton behavior (e.g., `src/app/service/auth.service.ts`).
- **State Management**: Uses signals for component state (e.g., `title = signal('a-thursday-frontend')` in `src/app/app.ts`).
- **Forms**: Reactive forms with FormBuilder for validation (e.g., email and mobile login forms in `src/app/pages/login/login.ts`).
- **UI**: Angular Material components imported directly in components (e.g., `MatButtonModule` in `src/app/app.ts`).

## Key Patterns
- **Authentication Flow**: Login via email/password or mobile/OTP, store JWT token in `localStorage`, redirect to `/dashboard`.
- **API Calls**: Use `HttpClient` with observables, handle responses in subscribe blocks (e.g., `auth.loginWithEmail().subscribe(...)`).
- **Error Handling**: Display errors with `alert(err.error.message)` for user feedback.
- **Form Validation**: Custom patterns like `Validators.pattern('^[0-9]{10}$')` for mobile numbers.
- **Navigation**: Use `Router.navigate(['/path'])` for programmatic routing.
- **External Assets**: Static JS/CSS libraries in `src/assets/`, referenced in `src/index.html`.

## Development Workflow
- **Serve**: `npm start` or `ng serve` runs on `http://localhost:4200`.
- **Build**: `ng build` outputs to `dist/`.
- **Test**: `ng test` uses Vitest runner.
- **Lint/Format**: Prettier configured in `package.json` with `printWidth: 100`, `singleQuote: true`, Angular parser for HTML.

## Conventions
- **File Naming**: Components in `pages/` or `shared/`, services in `service/`, kebab-case files (e.g., `login.ts`, `auth.service.ts`).
- **Imports**: Relative paths for templates/styles (e.g., `templateUrl: './login.html'`).
- **Selectors**: `app-` prefix (e.g., `<app-header>` in `src/app/app.html`).
- **API URLs**: Hardcoded in services (e.g., `private API_URL = 'http://localhost:5000/api/auth'`).
- **Change Detection**: Not explicitly set, defaults to OnPush in Angular 21.

## Examples
- **Component Structure**: See `src/app/pages/login/login.ts` for form handling and service injection.
- **Service Methods**: `auth.service.ts` for HTTP POST requests with observables.
- **Routing**: Default route to `LoginComponent` in `app.routes.ts`.

Follow Angular 21 best practices: standalone components, signals, OnPush change detection, and accessibility (WCAG AA).</content>
<parameter name="filePath">g:\PHIAN_INFO\a-thursday-frontend\.github\copilot-instructions.md