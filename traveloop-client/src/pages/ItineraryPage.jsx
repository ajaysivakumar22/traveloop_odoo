// src/pages/ItineraryPage.jsx
import { useEffect } from "react";
import { Plus, MapPin, Calendar, Clock } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";
import { restrictToVerticalAxis, restrictToParentElement } from "@dnd-kit/modifiers";
import { useTripStore } from "../store/tripStore.js";
import { useItineraryStore } from "../store/itineraryStore.js";
import { useUiStore } from "../store/uiStore.js";
import { formatDate, formatDateRange } from "../utils/formatDate.js";
import { reorderActivities as reorderApi } from "../api/activityApi.js";
import toast from "react-hot-toast";
import EmptyState from "../components/ui/EmptyState.jsx";
import Button from "../components/ui/Button.jsx";
import AddActivityModal from "../features/activity/AddActivityModal.jsx";
import EditActivityModal from "../features/activity/EditActivityModal.jsx";
import SortableActivityItem from "../features/activity/SortableActivityItem.jsx";

const DayCard = ({ day, index }) => {
  const { activities, reorderActivities } = useItineraryStore();
  const { openModal } = useUiStore();
  const dayActivities = activities[day.id] || [];

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = dayActivities.findIndex(a => a.id === active.id);
      const newIndex = dayActivities.findIndex(a => a.id === over.id);
      
      const newOrder = arrayMove(dayActivities, oldIndex, newIndex);
      reorderActivities(day.id, newOrder);

      try {
        const payload = newOrder.map((a, i) => ({ id: a.id, order: i }));
        await reorderApi(payload);
      } catch (err) {
        toast.error("Failed to save new order");
        reorderActivities(day.id, dayActivities); // Revert
      }
    }
  };

  return (
    <div className="bg-surface-900/60 backdrop-blur-md border border-surface-800 rounded-2xl p-4 flex flex-col gap-4 shadow-sm hover:border-surface-700 transition-colors duration-200">
      <div className="flex justify-between items-center border-b border-surface-800 pb-3">
        <div>
          <h3 className="font-semibold text-surface-100 font-display text-lg">Day {index + 1}</h3>
          <p className="text-xs text-surface-400 mt-0.5 font-medium tracking-wide uppercase">
            {formatDate(day.date, "EEEE, MMM d")}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 min-h-[40px]">
        {dayActivities.length === 0 ? (
          <div className="h-16 flex items-center justify-center border border-dashed border-surface-800 rounded-xl bg-surface-900/30">
            <p className="text-xs text-surface-500 italic">No activities planned</p>
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd} modifiers={[restrictToVerticalAxis, restrictToParentElement]}>
            <SortableContext items={dayActivities.map(a => a.id)} strategy={verticalListSortingStrategy}>
              {dayActivities.map(activity => (
                <SortableActivityItem 
                  key={activity.id} 
                  activity={activity} 
                  onClick={() => openModal("EDIT_ACTIVITY", { dayId: day.id, activity })} 
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>

      <Button 
        variant="ghost" 
        size="sm" 
        icon={Plus} 
        onClick={() => openModal("ADD_ACTIVITY", { dayId: day.id })}
        className="w-full mt-1 border border-dashed border-surface-700 hover:border-brand-500/50 hover:text-brand-400 hover:bg-brand-500/5 transition-colors"
      >
        Add Activity
      </Button>
    </div>
  );
};

const ItineraryPage = () => {
  const { activeTrip } = useTripStore();
  const { setActivities } = useItineraryStore();

  // Initialize itineraryStore activities from the activeTrip data
  useEffect(() => {
    if (activeTrip?.cities) {
      activeTrip.cities.forEach(city => {
        city.days.forEach(day => {
          setActivities(day.id, day.activities || []);
        });
      });
    }
  }, [activeTrip, setActivities]);

  if (!activeTrip?.cities?.length) {
    return (
      <div className="py-12">
        <EmptyState
          icon={MapPin}
          title="No cities yet"
          description="Add a city to your trip to start building your day-by-day itinerary."
          action={<Button icon={Plus}>Add First City</Button>}
        />
      </div>
    );
  }

  return (
    <div className="flex overflow-x-auto gap-6 pb-8 snap-x scrollbar-thin">
      {activeTrip.cities.map((city) => (
        <div key={city.id} className="min-w-[340px] max-w-[340px] shrink-0 flex flex-col gap-5 snap-start">
          
          {/* City Header */}
          <div className="glass p-5 rounded-2xl border border-surface-800 sticky top-0 z-10 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-surface-100">{city.name}</h2>
                <p className="text-sm text-surface-400 mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {city.country}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-surface-300 font-medium mt-4 bg-surface-900/50 py-2 px-3 rounded-xl w-fit border border-surface-700">
              <Calendar className="w-4 h-4 text-brand-400" />
              {formatDateRange(city.startDate, city.endDate)}
            </div>
          </div>

          {/* Days List */}
          <div className="flex flex-col gap-5">
            {city.days.map((day, index) => (
              <DayCard key={day.id} day={day} index={index} />
            ))}
          </div>
          
        </div>
      ))}

      {/* Add City Column Placeholder */}
      <div className="min-w-[340px] max-w-[340px] shrink-0 snap-start">
        <button className="w-full h-[140px] rounded-2xl border-2 border-dashed border-surface-700 bg-surface-900/30 hover:bg-surface-800/80 hover:border-surface-500 transition-all duration-200 flex flex-col items-center justify-center gap-3 text-surface-400 hover:text-surface-200 group">
          <div className="w-10 h-10 rounded-full bg-surface-800 group-hover:bg-surface-700 flex items-center justify-center transition-colors">
            <Plus className="w-5 h-5 text-brand-400" />
          </div>
          <span className="font-medium text-sm">Add Next City</span>
        </button>
      </div>

      <AddActivityModal />
      <EditActivityModal />
    </div>
  );
};

export default ItineraryPage;
