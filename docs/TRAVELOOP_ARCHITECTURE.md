# 🌍 Traveloop — Complete Software Architecture

> **Stack:** React · Tailwind · Zustand · React Router · Axios | Node.js · Express · Prisma · PostgreSQL  
> **Paradigm:** Feature-sliced, modular, hackathon-speed-optimized

---

## 1. Frontend Folder Structure

```
traveloop-client/
├── public/
│   └── assets/                     # Static images, icons, og-images
│
├── src/
│   ├── api/                        # All Axios API call functions
│   │   ├── authApi.js
│   │   ├── tripApi.js
│   │   ├── itineraryApi.js
│   │   ├── activityApi.js
│   │   ├── budgetApi.js
│   │   ├── packingApi.js
│   │   ├── notesApi.js
│   │   └── index.js                # Re-export barrel
│   │
│   ├── components/                 # Reusable UI primitives
│   │   ├── ui/                     # Design system atoms
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Spinner.jsx
│   │   │   ├── Avatar.jsx
│   │   │   ├── Tooltip.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   └── EmptyState.jsx
│   │   │
│   │   ├── layout/                 # Structural components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── PageWrapper.jsx
│   │   │   └── AuthLayout.jsx
│   │   │
│   │   └── shared/                 # Domain-shared components
│   │       ├── TripCard.jsx
│   │       ├── CityTag.jsx
│   │       ├── BudgetDonut.jsx
│   │       ├── DateRangePicker.jsx
│   │       └── ShareModal.jsx
│   │
│   ├── features/                   # Feature-sliced modules (core pattern)
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   └── useAuth.js          # Auth-specific hook
│   │   │
│   │   ├── trip/
│   │   │   ├── TripForm.jsx
│   │   │   ├── TripHeader.jsx
│   │   │   ├── TripOverview.jsx
│   │   │   └── useTrip.js
│   │   │
│   │   ├── itinerary/
│   │   │   ├── ItineraryBuilder.jsx
│   │   │   ├── CityPanel.jsx
│   │   │   ├── DayColumn.jsx
│   │   │   ├── DragHandle.jsx
│   │   │   └── useItinerary.js
│   │   │
│   │   ├── activity/
│   │   │   ├── ActivityCard.jsx
│   │   │   ├── ActivityForm.jsx
│   │   │   ├── ActivityTimeline.jsx
│   │   │   └── useActivity.js
│   │   │
│   │   ├── budget/
│   │   │   ├── BudgetBreakdown.jsx
│   │   │   ├── BudgetForm.jsx
│   │   │   ├── ExpenseSummary.jsx
│   │   │   └── useBudget.js
│   │   │
│   │   ├── packing/
│   │   │   ├── PackingList.jsx
│   │   │   ├── PackingItem.jsx
│   │   │   ├── PackingCategory.jsx
│   │   │   └── usePacking.js
│   │   │
│   │   └── notes/
│   │       ├── NoteEditor.jsx
│   │       ├── NoteCard.jsx
│   │       └── useNotes.js
│   │
│   ├── hooks/                      # Global reusable hooks
│   │   ├── useDebounce.js
│   │   ├── useLocalStorage.js
│   │   ├── useMediaQuery.js
│   │   └── usePageTitle.js
│   │
│   ├── pages/                      # Route-level page components
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── CreateTripPage.jsx
│   │   ├── TripDetailPage.jsx
│   │   ├── ItineraryPage.jsx
│   │   ├── BudgetPage.jsx
│   │   ├── PackingPage.jsx
│   │   ├── NotesPage.jsx
│   │   ├── PublicItineraryPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── store/                      # Zustand state slices
│   │   ├── authStore.js
│   │   ├── tripStore.js
│   │   ├── itineraryStore.js
│   │   ├── uiStore.js              # Modals, toasts, sidebar state
│   │   └── index.js
│   │
│   ├── router/
│   │   ├── AppRouter.jsx           # All route definitions
│   │   ├── PrivateRoute.jsx        # Auth guard wrapper
│   │   └── routes.js               # Route path constants
│   │
│   ├── utils/
│   │   ├── axiosInstance.js        # Axios base config + interceptors
│   │   ├── formatDate.js
│   │   ├── formatCurrency.js
│   │   ├── calculateBudget.js
│   │   └── validators.js
│   │
│   ├── constants/
│   │   ├── activityCategories.js
│   │   ├── packingCategories.js
│   │   ├── currencies.js
│   │   └── tripStatuses.js
│   │
│   ├── styles/
│   │   └── globals.css             # Tailwind directives + CSS variables
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── tailwind.config.js
├── vite.config.js
└── package.json
```

**WHY this structure?**  
Feature-sliced design keeps every domain self-contained. When you add a feature (e.g., "weather"), you create one new folder instead of touching 6 different directories. The `ui/` layer is pure presentational — zero business logic — making it universally reusable.

---

## 2. Backend Folder Structure

```
traveloop-server/
├── prisma/
│   ├── schema.prisma               # Single source of truth for DB schema
│   ├── migrations/                 # Auto-generated migration files
│   └── seed.js                     # Sample data for development
│
├── src/
│   ├── config/
│   │   ├── db.js                   # Prisma client singleton
│   │   ├── env.js                  # Validated env variables (zod)
│   │   └── cors.js                 # CORS config
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js      # JWT verification
│   │   ├── validate.middleware.js  # Zod request validation
│   │   ├── error.middleware.js     # Global error handler
│   │   ├── rateLimiter.middleware.js
│   │   └── notFound.middleware.js
│   │
│   ├── modules/                    # Feature modules (mirror frontend features)
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.schema.js      # Zod validation schema
│   │   │
│   │   ├── user/
│   │   │   ├── user.routes.js
│   │   │   ├── user.controller.js
│   │   │   └── user.service.js
│   │   │
│   │   ├── trip/
│   │   │   ├── trip.routes.js
│   │   │   ├── trip.controller.js
│   │   │   ├── trip.service.js
│   │   │   └── trip.schema.js
│   │   │
│   │   ├── itinerary/
│   │   │   ├── itinerary.routes.js
│   │   │   ├── itinerary.controller.js
│   │   │   ├── itinerary.service.js
│   │   │   └── itinerary.schema.js
│   │   │
│   │   ├── activity/
│   │   │   ├── activity.routes.js
│   │   │   ├── activity.controller.js
│   │   │   ├── activity.service.js
│   │   │   └── activity.schema.js
│   │   │
│   │   ├── budget/
│   │   │   ├── budget.routes.js
│   │   │   ├── budget.controller.js
│   │   │   ├── budget.service.js
│   │   │   └── budget.schema.js
│   │   │
│   │   ├── packing/
│   │   │   ├── packing.routes.js
│   │   │   ├── packing.controller.js
│   │   │   ├── packing.service.js
│   │   │   └── packing.schema.js
│   │   │
│   │   └── notes/
│   │       ├── notes.routes.js
│   │       ├── notes.controller.js
│   │       ├── notes.service.js
│   │       └── notes.schema.js
│   │
│   ├── utils/
│   │   ├── jwt.js                  # Sign & verify tokens
│   │   ├── bcrypt.js               # Hash & compare passwords
│   │   ├── apiResponse.js          # Standard response shape
│   │   ├── asyncHandler.js         # Wrap async controllers
│   │   └── generateShareToken.js
│   │
│   ├── routes/
│   │   └── index.js                # Master router — mounts all modules
│   │
│   └── app.js                      # Express app setup
│
├── server.js                       # Entry point
├── .env
└── package.json
```

**WHY modules pattern?**  
Controller → Service → Prisma separation means your controller never touches the database directly. Service is testable in isolation. This three-layer pattern scales to microservices if needed post-hackathon.

---

## 3. Database Architecture

### Entity Relationship Overview

```
User
 └──< Trip
        ├──< City             (ordered list of cities in the trip)
        │     └──< Day        (each day per city)
        │           └──< Activity
        ├──< BudgetItem       (expense entries)
        ├──< PackingItem      (checklist items with categories)
        └──< TripNote         (rich text notes per trip)

Trip ──> shareToken           (unique slug for public sharing)
```

### Design Decisions

| Decision | Reasoning |
|---|---|
| `City` as a model (not just a string) | Enables ordering, date ranges per city, and future expansion (weather, hotel) |
| `Day` model between City and Activity | Maps exactly to the itinerary builder UI — one column per day |
| `BudgetItem` with `category` enum | Enables pie chart breakdown without complex grouping queries |
| `PackingItem` with `category` + `isPacked` | Supports filtered views and progress tracking |
| `shareToken` on Trip | Simple, stateless public sharing — no extra join table needed |
| Soft deletes via `deletedAt` | Recover accidentally deleted trips; keeps referential integrity |

---

## 4. Prisma Model Planning

```prisma
// ─── User ───────────────────────────────────────────────────────────────────
model User {
  id           String   @id @default(cuid())
  email        String   @unique
  passwordHash String
  name         String
  avatarUrl    String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  trips        Trip[]
}

// ─── Trip ────────────────────────────────────────────────────────────────────
model Trip {
  id          String      @id @default(cuid())
  title       String
  description String?
  coverImage  String?
  startDate   DateTime
  endDate     DateTime
  currency    String      @default("USD")
  totalBudget Float?
  isPublic    Boolean     @default(false)
  shareToken  String?     @unique
  status      TripStatus  @default(PLANNING)
  deletedAt   DateTime?

  userId      String
  user        User        @relation(fields: [userId], references: [id])

  cities      City[]
  budgetItems BudgetItem[]
  packingItems PackingItem[]
  notes       TripNote[]

  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

enum TripStatus { PLANNING ONGOING COMPLETED CANCELLED }

// ─── City ────────────────────────────────────────────────────────────────────
model City {
  id        String   @id @default(cuid())
  name      String
  country   String
  order     Int                       // drag-to-reorder support
  startDate DateTime
  endDate   DateTime
  tripId    String
  trip      Trip     @relation(fields: [tripId], references: [id])
  days      Day[]
}

// ─── Day ─────────────────────────────────────────────────────────────────────
model Day {
  id         String     @id @default(cuid())
  date       DateTime
  notes      String?
  cityId     String
  city       City       @relation(fields: [cityId], references: [id])
  activities Activity[]
}

// ─── Activity ────────────────────────────────────────────────────────────────
model Activity {
  id          String           @id @default(cuid())
  title       String
  description String?
  location    String?
  startTime   String?          // "09:00" — store as string for flexibility
  endTime     String?
  cost        Float?
  category    ActivityCategory
  order       Int
  dayId       String
  day         Day              @relation(fields: [dayId], references: [id])
}

enum ActivityCategory {
  TRANSPORT ACCOMMODATION FOOD SIGHTSEEING ADVENTURE SHOPPING OTHER
}

// ─── BudgetItem ──────────────────────────────────────────────────────────────
model BudgetItem {
  id       String         @id @default(cuid())
  label    String
  amount   Float
  category BudgetCategory
  date     DateTime?
  tripId   String
  trip     Trip           @relation(fields: [tripId], references: [id])
}

enum BudgetCategory {
  FLIGHTS ACCOMMODATION FOOD TRANSPORT ACTIVITIES SHOPPING MISC
}

// ─── PackingItem ─────────────────────────────────────────────────────────────
model PackingItem {
  id       String          @id @default(cuid())
  label    String
  category PackingCategory
  isPacked Boolean         @default(false)
  order    Int
  tripId   String
  trip     Trip            @relation(fields: [tripId], references: [id])
}

enum PackingCategory {
  CLOTHING TOILETRIES ELECTRONICS DOCUMENTS HEALTH MISC
}

// ─── TripNote ────────────────────────────────────────────────────────────────
model TripNote {
  id        String   @id @default(cuid())
  title     String
  content   String   // store as plain text or Markdown
  tripId    String
  trip      Trip     @relation(fields: [tripId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## 5. API Endpoint Planning

All endpoints are prefixed with `/api/v1`.  
🔒 = Requires JWT auth header | 🌐 = Public

### Auth

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register` 🌐 | Create account, return tokens |
| POST | `/auth/login` 🌐 | Login, return access + refresh token |
| POST | `/auth/refresh` 🌐 | Exchange refresh token for new access token |
| POST | `/auth/logout` 🔒 | Invalidate refresh token |
| GET | `/auth/me` 🔒 | Get current user profile |

### Trips

| Method | Path | Description |
|---|---|---|
| GET | `/trips` 🔒 | List all trips for current user |
| POST | `/trips` 🔒 | Create new trip |
| GET | `/trips/:id` 🔒 | Get full trip with cities, days, activities |
| PATCH | `/trips/:id` 🔒 | Update trip metadata |
| DELETE | `/trips/:id` 🔒 | Soft delete trip |
| POST | `/trips/:id/share` 🔒 | Generate/toggle public share token |
| GET | `/trips/public/:shareToken` 🌐 | Fetch public itinerary (read-only) |

### Cities & Itinerary

| Method | Path | Description |
|---|---|---|
| POST | `/trips/:id/cities` 🔒 | Add city to trip |
| PATCH | `/cities/:id` 🔒 | Update city (dates, name, order) |
| DELETE | `/cities/:id` 🔒 | Remove city (cascades days + activities) |
| PATCH | `/cities/reorder` 🔒 | Update order for multiple cities |

### Activities

| Method | Path | Description |
|---|---|---|
| GET | `/days/:dayId/activities` 🔒 | Get activities for a day |
| POST | `/days/:dayId/activities` 🔒 | Add activity to a day |
| PATCH | `/activities/:id` 🔒 | Update activity |
| DELETE | `/activities/:id` 🔒 | Remove activity |
| PATCH | `/activities/reorder` 🔒 | Reorder activities within a day |

### Budget

| Method | Path | Description |
|---|---|---|
| GET | `/trips/:id/budget` 🔒 | Get all budget items + summary |
| POST | `/trips/:id/budget` 🔒 | Add budget item |
| PATCH | `/budget/:id` 🔒 | Edit budget item |
| DELETE | `/budget/:id` 🔒 | Remove budget item |

### Packing

| Method | Path | Description |
|---|---|---|
| GET | `/trips/:id/packing` 🔒 | Get all packing items |
| POST | `/trips/:id/packing` 🔒 | Add packing item |
| PATCH | `/packing/:id` 🔒 | Toggle packed / edit label |
| DELETE | `/packing/:id` 🔒 | Remove item |
| PATCH | `/trips/:id/packing/reorder` 🔒 | Reorder items |

### Notes

| Method | Path | Description |
|---|---|---|
| GET | `/trips/:id/notes` 🔒 | Get all notes for trip |
| POST | `/trips/:id/notes` 🔒 | Create note |
| PATCH | `/notes/:id` 🔒 | Update note |
| DELETE | `/notes/:id` 🔒 | Delete note |

### Standard Response Shape

```json
{
  "success": true,
  "data": { },
  "message": "Trip created successfully",
  "error": null
}
```

**WHY versioned routes (`/v1`)?**  
Lets you ship `/v2` without breaking existing integrations. Costs nothing to add now, saves pain later.

---

## 6. Authentication Flow

### Access + Refresh Token Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                     LOGIN / REGISTER                         │
│                                                              │
│  Client ──POST /auth/login──► Server                        │
│         ◄── accessToken (15m) + refreshToken (7d) ──        │
│                                                              │
│  accessToken  → stored in memory (Zustand authStore)        │
│  refreshToken → stored in httpOnly cookie (not JS-readable) │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   AUTHENTICATED REQUEST                      │
│                                                              │
│  Client ──GET /trips──► Axios interceptor adds              │
│          Authorization: Bearer <accessToken>                 │
│          ──► Server validates JWT ──► Returns data          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    TOKEN REFRESH FLOW                        │
│                                                              │
│  Axios response interceptor catches 401                     │
│  ──POST /auth/refresh (cookie sent automatically)──►        │
│  ◄── new accessToken                                        │
│  Retry original failed request with new token               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                        LOGOUT                                │
│                                                              │
│  POST /auth/logout → server clears httpOnly cookie          │
│  Zustand authStore.clear() → removes accessToken from RAM   │
└─────────────────────────────────────────────────────────────┘
```

**WHY this hybrid approach?**
- Access token in memory = XSS can't steal it (no localStorage)
- Refresh token in httpOnly cookie = CSRF-protected via SameSite=Strict
- Short-lived access token = minimal blast radius if intercepted

---

## 7. State Management Planning

### Zustand Store Architecture

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   authStore     │  │   tripStore     │  │    uiStore      │
│─────────────────│  │─────────────────│  │─────────────────│
│ user            │  │ trips[]         │  │ sidebarOpen     │
│ accessToken     │  │ activeTrip      │  │ activeModal     │
│ isAuthenticated │  │ cities[]        │  │ toasts[]        │
│ login()         │  │ isLoading       │  │ openModal()     │
│ logout()        │  │ fetchTrip()     │  │ closeModal()    │
│ setUser()       │  │ createTrip()    │  │ addToast()      │
└─────────────────┘  │ updateCity()   │  └─────────────────┘
                     └─────────────────┘

┌─────────────────────────────────────────┐
│           itineraryStore                │
│─────────────────────────────────────────│
│ activeCityId                            │
│ activities (keyed by dayId)             │
│ dragState                               │
│ setActiveCity()                         │
│ reorderActivities()                     │
└─────────────────────────────────────────┘
```

### State Sourcing Rules

| What | Where | Why |
|---|---|---|
| User session | `authStore` (Zustand) | Persistent across pages, memory-safe |
| Trip list | `tripStore` (Zustand) + React Query cache | Server truth, stale-while-revalidate |
| Active trip detail | Server-fetched on page load, cached | Single source of truth |
| UI state (modals, toasts) | `uiStore` (Zustand) | Pure client concern |
| Form state | Local `useState` | Ephemeral, no global pollution |
| Drag state | `itineraryStore` (Zustand) | Cross-component drag coordination |

**WHY Zustand over Redux?**  
For a hackathon, Zustand's boilerplate-free API (no actions, reducers, dispatchers) cuts setup time by ~70% while being fully capable for this app's complexity.

---

## 8. Component Hierarchy

```
App
├── AppRouter
│   ├── PublicRoutes (no auth required)
│   │   ├── LandingPage
│   │   ├── LoginPage
│   │   │   └── AuthLayout > LoginForm > [Input, Button]
│   │   ├── RegisterPage
│   │   │   └── AuthLayout > RegisterForm > [Input, Button]
│   │   └── PublicItineraryPage
│   │       └── PageWrapper > [TripHeader, CityPanel, ActivityTimeline]
│   │
│   └── PrivateRoutes (auth guard)
│       ├── DashboardPage
│       │   └── PageWrapper > Navbar > Sidebar
│       │       └── [TripCard x N, Button "New Trip"]
│       │
│       ├── CreateTripPage
│       │   └── PageWrapper > TripForm
│       │       └── [Input, DateRangePicker, CurrencySelect, Button]
│       │
│       ├── TripDetailPage       ← shell with nested routes
│       │   ├── TripHeader       ← title, dates, share button
│       │   ├── TripNav          ← tabs: Itinerary/Budget/Packing/Notes
│       │   └── <Outlet />       ← nested page renders here
│       │       ├── ItineraryPage
│       │       │   └── ItineraryBuilder
│       │       │       ├── CityPanel x N
│       │       │       │   └── DayColumn x N
│       │       │       │       └── ActivityCard x N (draggable)
│       │       │       └── AddCityButton
│       │       │
│       │       ├── BudgetPage
│       │       │   └── [BudgetDonut, ExpenseSummary, BudgetForm, BudgetItem x N]
│       │       │
│       │       ├── PackingPage
│       │       │   └── [PackingCategory x N > PackingItem x N]
│       │       │
│       │       └── NotesPage
│       │           └── [NoteCard x N, NoteEditor]
│       │
│       └── NotFoundPage
│
└── GlobalToastContainer        ← portal, always mounted
```

---

## 9. Page Routing Structure

```javascript
// routes.js — path constants (never hardcode strings)
export const ROUTES = {
  HOME:           '/',
  LOGIN:          '/login',
  REGISTER:       '/register',
  DASHBOARD:      '/dashboard',
  CREATE_TRIP:    '/trips/new',
  TRIP:           '/trips/:tripId',
  ITINERARY:      '/trips/:tripId/itinerary',
  BUDGET:         '/trips/:tripId/budget',
  PACKING:        '/trips/:tripId/packing',
  NOTES:          '/trips/:tripId/notes',
  PUBLIC_TRIP:    '/share/:shareToken',
  NOT_FOUND:      '*',
}
```

### Nested Route Structure (React Router v6)

```
/                           → LandingPage
/login                      → LoginPage
/register                   → RegisterPage
/share/:shareToken          → PublicItineraryPage (no auth)

/dashboard                  → DashboardPage             [PrivateRoute]
/trips/new                  → CreateTripPage            [PrivateRoute]

/trips/:tripId              → TripDetailPage (shell)    [PrivateRoute]
  /trips/:tripId/itinerary  → ItineraryPage             [nested]
  /trips/:tripId/budget     → BudgetPage                [nested]
  /trips/:tripId/packing    → PackingPage               [nested]
  /trips/:tripId/notes      → NotesPage                 [nested]
```

**WHY nested routes for trip detail?**  
The `TripDetailPage` shell (header + tab nav) stays mounted while only the `<Outlet>` re-renders. This avoids re-fetching trip metadata on every tab switch and gives buttery-smooth tab transitions with Framer Motion.

---

## 10. Best Development Order

### Phase 1 — Foundation (Day 1 AM)
```
1. Scaffold Vite + React + Tailwind + React Router
2. Scaffold Express + Prisma + PostgreSQL connection
3. Write Prisma schema → run first migration
4. Build auth endpoints (register/login/refresh)
5. Build authStore + Axios instance with interceptors
6. Build LoginPage + RegisterPage
7. Implement PrivateRoute guard
```

### Phase 2 — Core Trip Flow (Day 1 PM)
```
8. Trip CRUD endpoints + service layer
9. tripStore Zustand slice
10. DashboardPage with TripCard list
11. CreateTripPage with TripForm
12. TripDetailPage shell + tab routing
```

### Phase 3 — Itinerary Builder (Day 2 AM)
```
13. City/Day/Activity endpoints
14. ItineraryBuilder + CityPanel + DayColumn
15. ActivityForm + ActivityCard
16. Drag-to-reorder (dnd-kit)
17. itineraryStore
```

### Phase 4 — Supporting Features (Day 2 PM)
```
18. Budget endpoints + BudgetPage + BudgetDonut chart
19. Packing endpoints + PackingList + category grouping
20. Notes endpoints + NoteEditor (Markdown)
21. Public sharing — shareToken generation + PublicItineraryPage
```

### Phase 5 — Polish (Day 3)
```
22. Framer Motion page transitions + micro-interactions
23. Responsive design pass
24. Error states + loading skeletons
25. Toast notifications
26. Seed data for demo
27. Deployment
```

**WHY this order?**  
Auth first = nothing works without it. Trip creation second = it's the parent entity all other features depend on. Itinerary third = the headline feature judges will evaluate first.

---

## 11. Reusable Component Strategy

### Tier 1 — Design System Atoms (`/components/ui/`)
Zero business logic. Accept only props. Never import from stores.

```
Button     → variant (primary/ghost/danger), size, loading state, icon slot
Input      → label, error, helper text, controlled
Modal      → title, children, footer actions, onClose
Card       → padding variant, hover state, onClick
Badge      → color variant, label
Spinner    → size variant
```

### Tier 2 — Domain Shared (`/components/shared/`)
Know about domain concepts but not about specific stores.

```
TripCard        → accepts trip object as prop
DateRangePicker → emits onChange with { startDate, endDate }
BudgetDonut     → accepts items[], renders Recharts pie
ShareModal      → accepts shareToken, handles copy-to-clipboard
CityTag         → accepts city name + country
```

### Tier 3 — Feature Components (`/features/*/`)
Connected to stores and API calls. Orchestrate Tier 1 + 2.

```
ItineraryBuilder → reads from itineraryStore, renders CityPanel grid
ActivityCard     → reads from activityStore, dispatches updates
BudgetBreakdown  → reads budget from tripStore, renders chart + table
```

### Naming Conventions

| Convention | Example |
|---|---|
| Components | PascalCase — `TripCard.jsx` |
| Hooks | camelCase with `use` prefix — `useTrip.js` |
| Stores | camelCase with `Store` suffix — `tripStore.js` |
| API files | camelCase with `Api` suffix — `tripApi.js` |
| Routes | kebab-case constants — `/trips/:tripId/budget` |
| DB models | PascalCase singular — `Trip`, `BudgetItem` |
| Enums | SCREAMING_SNAKE_CASE — `TripStatus.PLANNING` |

---

## 12. Deployment Strategy

### Frontend → Vercel

```
traveloop-client/
  vercel.json:
    {
      "rewrites": [{ "source": "/(.*)", "destination": "/" }]
    }
```
- Automatic preview URLs per PR
- Zero config for Vite builds
- Environment variables via Vercel dashboard

### Backend → Railway

```
traveloop-server/
  Procfile: web: node server.js
  OR
  railway.toml for auto-detection
```
- PostgreSQL as Railway plugin (one click)
- Auto-deploys from main branch
- Free tier is sufficient for hackathon traffic

### Environment Variables

```
# Client (.env)
VITE_API_BASE_URL=https://your-api.railway.app/api/v1

# Server (.env)
DATABASE_URL=postgresql://...
JWT_ACCESS_SECRET=...
JWT_REFRESH_SECRET=...
CLIENT_URL=https://your-app.vercel.app
PORT=8080
```

### CI/CD (optional for hackathon)
Push to `main` → Vercel auto-deploys frontend → Railway auto-deploys backend. No extra setup needed — this is production-grade out of the box.

---

## 13. Security Best Practices

### Authentication
- [ ] Passwords hashed with `bcrypt` (cost factor 12)
- [ ] Access tokens expire in 15 minutes
- [ ] Refresh tokens in `httpOnly; SameSite=Strict` cookies
- [ ] Refresh token stored hashed in DB (not plaintext)

### API Security
- [ ] All private routes behind `auth.middleware.js`
- [ ] Ownership checks in service layer (user can only access their own trips)
- [ ] Zod schema validation on every request body
- [ ] Rate limiting on auth endpoints (express-rate-limit)
- [ ] CORS restricted to known frontend origin

### Data Security
- [ ] `shareToken` is a cryptographically random slug (nanoid), not a sequential ID
- [ ] Public itinerary endpoint returns read-only projection (no IDs, no user data)
- [ ] Soft deletes — data recoverable but hidden
- [ ] Parameterized queries via Prisma (zero SQL injection risk)

### Frontend Security
- [ ] No sensitive data in localStorage
- [ ] Access token never logged or exposed in URLs
- [ ] Content-Security-Policy header on Express

---

## 14. Recommended npm Packages

### Frontend

| Package | Purpose | Why |
|---|---|---|
| `@dnd-kit/core` + `@dnd-kit/sortable` | Drag-and-drop itinerary | Most accessible, modern DnD library |
| `framer-motion` | Animations & transitions | Already in stack; best-in-class |
| `recharts` | Budget charts | Lightweight, React-native charting |
| `react-datepicker` | Date range selection | Mature, hackathon-safe |
| `react-hot-toast` | Toast notifications | 2KB, beautiful defaults |
| `react-hook-form` | Form management | Performant, minimal re-renders |
| `@uiw/react-md-editor` | Notes markdown editor | Zero-config markdown WYSIWYG |
| `nanoid` | Generate share tokens (client) | Tiny, crypto-safe |
| `date-fns` | Date manipulation | Tree-shakeable, no moment.js bloat |
| `lucide-react` | Icon library | Consistent, tree-shakeable |
| `clsx` | Conditional className utility | Cleaner than template literals |

### Backend

| Package | Purpose | Why |
|---|---|---|
| `jsonwebtoken` | JWT signing/verification | The standard |
| `bcryptjs` | Password hashing | Pure JS, no native build needed |
| `zod` | Request body validation | TypeScript-friendly, composable |
| `express-rate-limit` | Rate limiting | One-line protection for auth routes |
| `cookie-parser` | Parse httpOnly cookies | Required for refresh token flow |
| `cors` | Cross-origin config | Required for frontend ↔ backend |
| `helmet` | Security HTTP headers | One-liner security hardening |
| `morgan` | HTTP request logging | Instant visibility during dev |
| `nanoid` | Generate share tokens | Crypto-random, URL-safe |
| `dotenv` | Environment variables | Standard |
| `nodemon` | Dev auto-restart | Required for DX |

---

## Architecture Summary

```
┌─────────────────────────────────────────────────────────────────┐
│                        TRAVELOOP                                 │
│                                                                  │
│  React (Vite)          Express.js              PostgreSQL        │
│  ┌─────────────┐       ┌─────────────┐        ┌──────────────┐  │
│  │ Pages       │       │ Routes      │        │ Users        │  │
│  │ Features    │◄─────►│ Controllers │◄──────►│ Trips        │  │
│  │ Components  │ Axios │ Services    │ Prisma │ Cities       │  │
│  │ Zustand     │       │ Middleware  │        │ Days         │  │
│  │ React Router│       │ Utils       │        │ Activities   │  │
│  └─────────────┘       └─────────────┘        │ Budget items │  │
│       Vercel               Railway             │ Packing      │  │
│                                                │ Notes        │  │
│                                                └──────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**Core Architecture Principles Applied:**
1. **Feature-sliced** — add features without touching unrelated code
2. **Three-layer backend** — routes → controllers → services → Prisma
3. **State stratification** — server state vs UI state are never mixed
4. **Security by default** — auth, ownership, validation at every layer
5. **Hackathon-velocity** — decisions optimize for speed without sacrificing scalability
