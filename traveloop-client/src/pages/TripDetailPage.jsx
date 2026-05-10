// src/pages/TripDetailPage.jsx
// Shell page — header + tab nav, nested pages render in <Outlet />
import { useEffect, useState } from "react";
import { useParams, Outlet, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Globe, Share2, Trash2 } from "lucide-react";
import PageWrapper from "../components/layout/PageWrapper.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import { useTripStore } from "../store/tripStore.js";
import { getTrip } from "../api/tripApi.js";
import { TRIP_STATUS } from "../constants/tripStatuses.js";
import { formatDateRange, tripDuration } from "../utils/formatDate.js";
import { ROUTES, buildPath } from "../router/routes.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { clsx } from "clsx";
import toast from "react-hot-toast";

const tabs = [
  { label: "Itinerary", key: "itinerary" },
  { label: "Budget",    key: "budget" },
  { label: "Packing",   key: "packing" },
  { label: "Notes",     key: "notes" },
];

const TripDetailPage = () => {
  const { tripId } = useParams();
  const { activeTrip, setActiveTrip } = useTripStore();
  const [isTripLoading, setIsTripLoading] = useState(true);
  const navigate = useNavigate();

  usePageTitle(activeTrip?.title || "Trip");

  useEffect(() => {
    const fetchTrip = async () => {
      setIsTripLoading(true);
      try {
        const { data } = await getTrip(tripId);
        setActiveTrip(data.data.trip);
      } catch {
        toast.error("Trip not found");
        navigate(ROUTES.DASHBOARD);
      } finally {
        setIsTripLoading(false);
      }
    };
    fetchTrip();
    return () => setActiveTrip(null);
  }, [tripId, setActiveTrip, navigate]);

  if (isTripLoading || !activeTrip) {
    return (
      <PageWrapper>
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-3">
              <Skeleton className="w-24 h-4" />
              <Skeleton className="w-64 h-8" />
              <Skeleton className="w-48 h-4" />
            </div>
            <Skeleton className="w-20 h-9" />
          </div>
          <div className="flex gap-4 border-b border-surface-800 pb-px">
            <Skeleton className="w-20 h-8" />
            <Skeleton className="w-20 h-8" />
            <Skeleton className="w-20 h-8" />
          </div>
          <Skeleton className="w-full h-96 mt-4" />
        </div>
      </PageWrapper>
    );
  }

  const status = TRIP_STATUS[activeTrip.status];

  return (
    <PageWrapper>
      {/* Trip Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-200 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> All Trips
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-2">
          <div>
            <div className="flex items-center gap-3 mb-1.5 flex-wrap">
              <h1 className="font-display font-bold text-2xl md:text-3xl text-surface-100 leading-tight">{activeTrip.title}</h1>
              <Badge label={status.label} color={status.color} />
            </div>
            <div className="flex items-center gap-3 sm:gap-4 text-sm text-surface-500 flex-wrap">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {formatDateRange(activeTrip.startDate, activeTrip.endDate)}
              </span>
              <span className="hidden sm:inline">•</span>
              <span>{tripDuration(activeTrip.startDate, activeTrip.endDate)}</span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                {activeTrip.cities?.length || 0} cities
              </span>
            </div>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="secondary" size="sm" icon={Share2} className="w-full sm:w-auto justify-center">Share</Button>
          </div>
        </div>

        {/* Tab Nav */}
        <div className="flex gap-1 sm:gap-4 border-b border-surface-800 mt-6 mb-6 overflow-x-auto scrollbar-none snap-x pb-px">
          {tabs.map(({ label, key }) => (
            <NavLink
              key={key}
              to={buildPath(ROUTES[key.toUpperCase()], { tripId })}
              className={({ isActive }) =>
                clsx(
                  "px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-all duration-200 whitespace-nowrap snap-start",
                  isActive
                    ? "border-brand-500 text-brand-400"
                    : "border-transparent text-surface-400 hover:text-surface-200 hover:border-surface-600"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </motion.div>

      {/* Nested page renders here */}
      <Outlet />
    </PageWrapper>
  );
};

export default TripDetailPage;
