// src/pages/PackingPage.jsx
import { useEffect, useMemo } from "react";
import { Plus, Package, CheckCircle2, Circle, Edit2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTripStore } from "../store/tripStore.js";
import { usePackingStore } from "../store/packingStore.js";
import { useUiStore } from "../store/uiStore.js";
import { getPackingList, updatePackingItem } from "../api/packingApi.js";
import { PACKING_CATEGORIES } from "../features/packing/AddPackingModal.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Button from "../components/ui/Button.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import AddPackingModal from "../features/packing/AddPackingModal.jsx";
import EditPackingModal from "../features/packing/EditPackingModal.jsx";
import toast from "react-hot-toast";
import { clsx } from "clsx";

const PackingPage = () => {
  const { activeTrip } = useTripStore();
  const { items, setItems, updateItem, isLoading, setLoading } = usePackingStore();
  const { openModal } = useUiStore();

  useEffect(() => {
    if (!activeTrip) return;
    const fetchPackingList = async () => {
      setLoading(true);
      try {
        const { data } = await getPackingList(activeTrip.id);
        setItems(data.data.items || []);
      } catch (err) {
        toast.error("Failed to load packing list");
      } finally {
        setLoading(false);
      }
    };
    fetchPackingList();
  }, [activeTrip, setItems, setLoading]);

  const handleTogglePacked = async (item) => {
    // Optimistic update
    const updated = { ...item, isPacked: !item.isPacked };
    updateItem(updated);

    try {
      await updatePackingItem(activeTrip.id, item.id, { isPacked: updated.isPacked });
    } catch (err) {
      toast.error("Failed to update status");
      // Revert
      updateItem(item);
    }
  };

  const { progress, groupedItems } = useMemo(() => {
    const total = items.length;
    const packed = items.filter(i => i.isPacked).length;
    const prog = total === 0 ? 0 : Math.round((packed / total) * 100);

    const grouped = PACKING_CATEGORIES.map(cat => ({
      ...cat,
      items: items.filter(i => i.category === cat.value).sort((a,b) => {
        if (a.isPacked === b.isPacked) return new Date(b.createdAt) - new Date(a.createdAt);
        return a.isPacked ? 1 : -1; // packed at the bottom
      }),
    })).filter(g => g.items.length > 0);

    return { progress: prog, groupedItems: grouped };
  }, [items]);

  if (isLoading && items.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="w-full max-w-md space-y-3">
            <Skeleton className="w-48 h-8" />
            <Skeleton className="w-full h-2 rounded-full" />
          </div>
          <Skeleton className="w-32 h-10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-64 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold font-display text-surface-100">Packing List</h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex-1 h-2 bg-surface-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-brand-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-sm font-medium text-brand-400 min-w-[3ch]">{progress}%</span>
          </div>
        </div>
        <Button icon={Plus} onClick={() => openModal("ADD_PACKING", { tripId: activeTrip?.id })}>
          Add Item
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Package}
            title="Your bag is empty"
            description="Start building your packing list so you don't forget anything important."
            action={<Button icon={Plus} onClick={() => openModal("ADD_PACKING", { tripId: activeTrip?.id })}>Add First Item</Button>}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4 items-start">
          {groupedItems.map(group => (
            <div key={group.value} className="bg-surface-900/60 backdrop-blur-md border border-surface-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
              <div className="px-5 py-4 border-b border-surface-800 flex justify-between items-center bg-surface-900/80">
                <h3 className="font-semibold text-surface-100 font-display">{group.label}</h3>
                <span className="text-xs font-medium bg-surface-800 text-surface-400 px-2 py-1 rounded-md">
                  {group.items.filter(i => i.isPacked).length} / {group.items.length}
                </span>
              </div>
              <div className="flex-1 p-2">
                <ul className="flex flex-col gap-1">
                  <AnimatePresence initial={false}>
                    {group.items.map(item => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="group flex items-center justify-between p-2 rounded-xl hover:bg-surface-800/50 transition-colors"
                      >
                        <button 
                          className="flex items-center gap-3 flex-1 text-left"
                          onClick={() => handleTogglePacked(item)}
                        >
                          <motion.div 
                            whileTap={{ scale: 0.9 }}
                            className={clsx(
                              "flex-shrink-0 transition-colors duration-200",
                              item.isPacked ? "text-brand-500" : "text-surface-500 group-hover:text-surface-400"
                            )}
                          >
                            {item.isPacked ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                          </motion.div>
                          <span className={clsx(
                            "text-sm font-medium transition-all duration-200",
                            item.isPacked ? "text-surface-500 line-through" : "text-surface-200"
                          )}>
                            {item.label}
                          </span>
                        </button>
                        <button
                          onClick={() => openModal("EDIT_PACKING", { tripId: activeTrip?.id, item })}
                          className="p-1.5 text-surface-600 hover:text-brand-400 hover:bg-surface-800 rounded-md opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                          title="Edit Item"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="mt-2 px-2 pb-2">
                  <button 
                    onClick={() => openModal("ADD_PACKING", { tripId: activeTrip?.id, defaultCategory: group.value })}
                    className="flex items-center gap-2 text-xs font-medium text-surface-500 hover:text-brand-400 transition-colors py-2"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add {group.label}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddPackingModal />
      <EditPackingModal />
    </div>
  );
};

export default PackingPage;
