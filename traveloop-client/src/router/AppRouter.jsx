// src/router/AppRouter.jsx
// All route definitions in one place.
// Lazy-load pages for code splitting.

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ROUTES } from "./routes.js";
import PrivateRoute from "./PrivateRoute.jsx";
import Spinner from "../components/ui/Spinner.jsx";

// Public pages
const LandingPage      = lazy(() => import("../pages/LandingPage.jsx"));
const LoginPage        = lazy(() => import("../pages/LoginPage.jsx"));
const RegisterPage     = lazy(() => import("../pages/RegisterPage.jsx"));
const NotFoundPage     = lazy(() => import("../pages/NotFoundPage.jsx"));

// Protected pages
const DashboardPage    = lazy(() => import("../pages/DashboardPage.jsx"));
const CreateTripPage   = lazy(() => import("../pages/CreateTripPage.jsx"));
const TripDetailPage   = lazy(() => import("../pages/TripDetailPage.jsx"));

// Nested trip pages (stubs — filled in Phase 3–4)
const ItineraryPage    = lazy(() => import("../pages/ItineraryPage.jsx"));
const BudgetPage       = lazy(() => import("../pages/BudgetPage.jsx"));
const PackingPage      = lazy(() => import("../pages/PackingPage.jsx"));
const NotesPage        = lazy(() => import("../pages/NotesPage.jsx"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface-950">
    <Spinner size="lg" />
  </div>
);

const AppRouter = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      {/* ── Public ─────────────────────────────────────── */}
      <Route path={ROUTES.HOME}     element={<LandingPage />} />
      <Route path={ROUTES.LOGIN}    element={<LoginPage />} />
      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

      {/* ── Protected ──────────────────────────────────── */}
      <Route element={<PrivateRoute />}>
        <Route path={ROUTES.DASHBOARD}   element={<DashboardPage />} />
        <Route path={ROUTES.CREATE_TRIP} element={<CreateTripPage />} />

        {/* Trip shell with nested sub-routes */}
        <Route path={ROUTES.TRIP} element={<TripDetailPage />}>
          <Route path={ROUTES.ITINERARY} element={<ItineraryPage />} />
          <Route path={ROUTES.BUDGET}    element={<BudgetPage />} />
          <Route path={ROUTES.PACKING}   element={<PackingPage />} />
          <Route path={ROUTES.NOTES}     element={<NotesPage />} />
        </Route>
      </Route>

      {/* ── 404 ────────────────────────────────────────── */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

export default AppRouter;
