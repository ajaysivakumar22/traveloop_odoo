// src/pages/DashboardPage.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Globe, Calendar, Wallet, TrendingUp } from "lucide-react";
import PageWrapper from "../components/layout/PageWrapper.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Badge from "../components/ui/Badge.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import { useAuthStore } from "../store/authStore.js";
import { useTripStore } from "../store/tripStore.js";
import { TRIP_STATUS } from "../constants/tripStatuses.js";
import { formatDateRange, tripDuration } from "../utils/formatDate.js";
import { ROUTES, buildPath } from "../router/routes.js";
import { usePageTitle } from "../hooks/usePageTitle.js";

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.3 } }),
};

const TripCard = ({ trip, index, onClick }) => {
  const status = TRIP_STATUS[trip.status];
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -3, transition: { duration: 0.15 } }}
    >
      <Card hover onClick={onClick} padding="none" className="overflow-hidden group hover:shadow-brand-500/10 hover:shadow-xl hover:border-brand-500/30 transition-all duration-300">
        {/* Cover image strip */}
        <div className="h-32 bg-gradient-to-br from-brand-900/80 via-surface-800 to-surface-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(37,99,235,0.25),transparent)] transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
          <Globe className="absolute right-4 -bottom-4 w-20 h-20 text-brand-500/10 group-hover:text-brand-500/20 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500" />
          <div className="absolute top-4 left-4">
            <Badge label={status.label} color={status.color} />
          </div>
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-surface-100 font-display leading-tight line-clamp-1">
            {trip.title}
          </h3>

          <div className="flex items-center gap-4 text-xs text-surface-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDateRange(trip.startDate, trip.endDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              {tripDuration(trip.startDate, trip.endDate)}
            </span>
          </div>

          {trip._count && (
            <div className="flex gap-3 text-xs text-surface-500 pt-1 border-t border-surface-800">
              <span>{trip._count.cities ?? 0} cities</span>
              <span>·</span>
              <span>{trip._count.budgetItems ?? 0} expenses</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

const DashboardPage = () => {
  usePageTitle("Dashboard");
  const { user } = useAuthStore();
  const { trips, isLoading } = useTripStore();
  const navigate = useNavigate();

  return (
    <PageWrapper>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="font-display font-bold text-2xl text-surface-100">
            Hey, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-surface-400 text-sm mt-1">Here are all your trips</p>
        </div>
        <Button
          icon={Plus}
          onClick={() => navigate(ROUTES.CREATE_TRIP)}
          size="md"
        >
          New Trip
        </Button>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total trips",    value: trips.length,                                                  icon: Globe },
          { label: "Planning",       value: trips.filter(t => t.status === "PLANNING").length,             icon: Calendar },
          { label: "Ongoing",        value: trips.filter(t => t.status === "ONGOING").length,              icon: TrendingUp },
          { label: "Completed",      value: trips.filter(t => t.status === "COMPLETED").length,            icon: Wallet },
        ].map(({ label, value, icon: Icon }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Card className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-600/10 border border-brand-600/20 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-brand-400" />
              </div>
              <div>
                <p className="text-xl font-bold font-display text-surface-100">{value}</p>
                <p className="text-xs text-surface-500">{label}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Trip grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex flex-col gap-3">
              <Skeleton className="w-full h-28 rounded-xl" />
              <div className="px-1 space-y-3">
                <Skeleton className="w-3/4 h-5" />
                <Skeleton className="w-1/2 h-4" />
                <Skeleton className="w-full h-4 mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : trips.length === 0 ? (
        <EmptyState
          icon={Globe}
          title="No trips yet"
          description="Create your first trip and start planning your next adventure."
          action={
            <Button icon={Plus} onClick={() => navigate(ROUTES.CREATE_TRIP)}>
              Create your first trip
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {trips.map((trip, i) => (
            <TripCard
              key={trip.id}
              trip={trip}
              index={i}
              onClick={() => navigate(buildPath(ROUTES.TRIP, { tripId: trip.id }))}
            />
          ))}
        </div>
      )}
    </PageWrapper>
  );
};

export default DashboardPage;
