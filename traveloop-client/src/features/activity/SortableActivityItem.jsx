// src/features/activity/SortableActivityItem.jsx
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Clock, MapPin, GripVertical } from "lucide-react";
import { ACTIVITY_CATEGORIES } from "../../constants/activityCategories.js";

const SortableActivityItem = ({ activity, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activity.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
    position: "relative",
  };

  const categoryDef = ACTIVITY_CATEGORIES.find(c => c.value === activity.category) || ACTIVITY_CATEGORIES[ACTIVITY_CATEGORIES.length - 1];
  const CatIcon = categoryDef?.icon;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`p-3 rounded-xl bg-surface-800/90 border transition-all duration-200 shadow-sm flex items-start gap-2 group ${
        isDragging ? "border-brand-500 shadow-lg shadow-brand-500/10 scale-[1.02]" : "border-surface-700 hover:border-surface-600"
      }`}
    >
      <div 
        {...attributes} 
        {...listeners}
        className="mt-1 cursor-grab active:cursor-grabbing text-surface-600 hover:text-surface-300 p-1 rounded transition-colors touch-none outline-none"
      >
        <GripVertical className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0 cursor-pointer" onClick={onClick}>
        <div className="flex items-start gap-3">
          {CatIcon && (
            <div className="p-2 rounded-lg shrink-0 mt-0.5" style={{ backgroundColor: `${categoryDef.color}15`, color: categoryDef.color }}>
              <CatIcon className="w-4 h-4" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="font-medium text-surface-100 leading-tight truncate">{activity.title}</div>
            {(activity.startTime || activity.location) && (
              <div className="flex items-center gap-2 text-xs text-surface-400 mt-2 font-medium">
                {activity.startTime && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {activity.startTime}{activity.endTime ? ` - ${activity.endTime}` : ""}
                  </span>
                )}
                {activity.startTime && activity.location && <span className="text-surface-600">•</span>}
                {activity.location && (
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{activity.location}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortableActivityItem;
