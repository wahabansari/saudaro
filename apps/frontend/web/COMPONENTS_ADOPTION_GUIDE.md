# SAUDARO Frontend Components - Adoption Guide

## Overview

All SAUDARO frontend components are located in:
`apps/frontend/web/src/components/ui/`

They are **production-ready, accessible, and flexible**. Use them anywhere in your Next.js app or extract them for standalone use.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd apps/frontend/web
npm install
```

### 2. Set Up API Client

Configure `src/lib/api-client.ts` with your API URL:

```typescript
export const apiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  () => localStorage.getItem('saudaro_access_token')
);
```

### 3. Wrap Your App with AuthProvider

Update `src/app/layout.tsx`:

```tsx
import { SaudaroProvider } from '@/providers/SaudaroProvider';

export default function RootLayout({ children }) {
  return (
    <SaudaroProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </SaudaroProvider>
  );
}
```

### 4. Use Components in Pages

```tsx
// src/app/login/page.tsx
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return <LoginForm />;
}
```

## 📦 Available Components

| Component | File | Description |
|-----------|------|-------------|
| Button | `Button.tsx` | Primary action button with loading states |
| Input | `Input.tsx` | Form input with validation states |
| Combobox | `Combobox.tsx` | Searchable dropdown (Radix Popover) |
| Dialog | `Dialog.tsx` | Modal dialog with overlay |
| Sheet | `Sheet.tsx` | Slide-out panel from right |
| Popover | `Popover.tsx` | Floating tooltip/popover |
| Tooltip | `Tooltip.tsx` | Hover tooltip |
| Menu | `Menu.tsx` | Dropdown menu |
| UserMenu | `UserMenu.tsx` | User profile dropdown |
| CommandPalette | `CommandPalette.tsx` | Ctrl+K command palette |
| DatePicker | `DatePicker.tsx` | Date picker |
| PageLoader | `PageLoader.tsx` | Global loading spinner |
| Skeleton | `Skeleton.tsx` | Loading skeleton placeholder |
| Spinner | `Spinner.tsx` | Circular loading spinner |
| Toast | `Toast.tsx` | Notification toast |
| Avatar | `Avatar.tsx` | User avatar |
| Badge | `Badge.tsx` | Status badge |
| Card | `Card.tsx` | Content card container |
| Checkbox | `Checkbox.tsx` | Checkbox input |
| Radio | `Radio.tsx` | Radio button group |
| Switch | `Switch.tsx` | Toggle switch |
| Select | `Select.tsx` | Native select |
| MultiSelect | `MultiSelect.tsx` | Multi-select dropdown |
| Tabs | `Tabs.tsx` | Tab navigation |
| Accordion | `Accordion.tsx` | Collapsible sections |
| Alert | `Alert.tsx` | Alert message |
| Banner | `Banner.tsx` | Site-wide banner |
| Breadcrumb | `Breadcrumb.tsx` | Navigation breadcrumb |
| Chip | `Chip.tsx` | Small tag-like element |
| Divider | `Divider.tsx` | Visual separator |
| IconButton | `IconButton.tsx` | Icon-only button |
| NumberInput | `NumberInput.tsx` | Numeric input |
| Progress | `Progress.tsx` | Progress bar |
| Rating | `Rating.tsx` | Star rating |
| Slider | `Slider.tsx` | Range slider |
| Stepper | `Stepper.tsx` | Multi-step progress |
| Tag | `Tag.tsx` | Categorization tag |
| Textarea | `Textarea.tsx` | Multi-line input |
| Pagination | `Pagination.tsx` | Page navigation |
| DataGrid | `DataGrid.tsx` | Data table |
| FilterDropdown | `FilterDropdown.tsx` | Filter dropdown |
| GridMenus | `GridMenus.tsx` | Grid action menus |
| FileUpload | `FileUpload.tsx` | File upload dropzone |
| DocumentTile | `DocumentTile.tsx` | Document preview card |
| ExporterCard | `ExporterCard.tsx` | Exporter profile card |
| ProductCard | `ProductCard.tsx` | Product listing card |
| QuotationCard | `QuotationCard.tsx` | Quotation card |
| RfqCard | `RfqCard.tsx` | RFQ card |
| VerificationBadge | `VerificationBadge.tsx` | Verification status |
| EmptyState | `EmptyState.tsx` | Empty state placeholder |
| Statistic | `Statistic.tsx` | Metric display |
| Navbar | `Navbar.tsx` | Top navigation bar |
| Sidebar | `Sidebar.tsx` | Side navigation |
| Footer | `Footer.tsx` | Site footer |
| PageHeader | `PageHeader.tsx` | Page header |
| RouteProgress | `RouteProgress.tsx` | Route loading progress |
| Timeline | `Timeline.tsx` | Timeline view |
| NegotiationThread | `NegotiationThread.tsx` | Chat thread |

## 🔌 Backend API Integration

### Available Backend Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/v1/auth/register` | Register new user |
| POST | `/v1/auth/login` | Login & get tokens |
| POST | `/v1/auth/refresh` | Refresh access token |
| POST | `/v1/auth/logout` | Logout (revoke session) |
| POST | `/v1/companies` | Create company |
| GET | `/v1/companies/mine` | List user's companies |
| GET | `/internal/memberships/:c/:u` | Get membership & permissions |
| POST | `/graphql` | GraphQL operations |
| GET | `/health/live` | Liveness probe |
| GET | `/health/ready` | Readiness probe |

### Auth Flow Example

```tsx
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { login, logout, user, isAuthenticated, hasPermission } = useAuth();

  if (!isAuthenticated) return <LoginForm />;

  return (
    <div>
      Welcome {user?.userId}
      {hasPermission('rfq.create') && <Button>Create RFQ</Button>}
      <Button onClick={logout}>Logout</Button>
    </div>
  );
}
```

### Company Creation Example

```tsx
import { CreateCompanyForm } from '@/components/company/CreateCompanyForm';

export default function CompaniesPage() {
  return <CreateCompanyForm />;
}
```

## 🧪 Running Tests

### Unit Tests (Vitest + React Testing Library)

```bash
cd apps/frontend/web
npm run test
npx vitest run src/components/ui/Button.test.tsx
npx vitest --watch
```

### Visual Regression Tests (Playwright)

```bash
npm run test:visual
```

### Accessibility Tests

```bash
npm run test:a11y
```