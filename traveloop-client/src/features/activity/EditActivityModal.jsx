// src/features/activity/EditActivityModal.jsx
import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useUiStore } from "../../store/uiStore.js";
import { useItineraryStore } from "../../store/itineraryStore.js";
import { updateActivity as updateApi, deleteActivity as deleteApi } from "../../api/activityApi.js";
import { ACTIVITY_CATEGORIES } from "../../constants/activityCategories.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";

const EditActivityModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { updateActivity, removeActivity } = useItineraryStore();
  
  const isOpen = activeModal === "EDIT_ACTIVITY";
  const dayId = modalData?.dayId;
  const activity = modalData?.activity;

  const [form, setForm] = useState({
    title: "",
    category: "OTHER",
    location: "",
    startTime: "",
    endTime: "",
    notes: "",
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Prefill form
  useEffect(() => {
    if (isOpen && activity) {
      setForm({
        title: activity.title || "",
        category: activity.category || "OTHER",
        location: activity.location || "",
        startTime: activity.startTime || "",
        endTime: activity.endTime || "",
        notes: activity.notes || "",
      });
      setErrors({});
      setConfirmDelete(false);
    }
  }, [isOpen, activity]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    return newErrors;
  };

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleUpdate = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const { data } = await updateApi(activity.id, {
        title: form.title.trim(),
        category: form.category,
        location: form.location.trim() || null,
        startTime: form.startTime || null,
        endTime: form.endTime || null,
        notes: form.notes.trim() || null,
      });
      
      updateActivity(dayId, data.data.activity);
      toast.success("Activity updated");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update activity");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteApi(activity.id);
      removeActivity(dayId, activity.id);
      toast.success("Activity deleted");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete activity");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Edit Activity"
      size="md"
      footer={
        confirmDelete ? (
          <div className="flex w-full items-center justify-between gap-3 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
            <span className="text-sm text-red-400 font-medium ml-1">Delete this activity?</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleDelete} loading={loading}>
                Confirm Delete
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex w-full justify-between items-center">
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="p-2 text-surface-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              disabled={loading}
              title="Delete Activity"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={closeModal} disabled={loading}>
                Cancel
              </Button>
              <Button onClick={handleUpdate} loading={loading}>
                Save Changes
              </Button>
            </div>
          </div>
        )
      }
    >
      <form onSubmit={handleUpdate} className="flex flex-col gap-4">
        <Input
          label="Title"
          placeholder="e.g. Visit Louvre Museum"
          value={form.title}
          onChange={set("title")}
          error={errors.title}
          required
        />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Category</label>
          <select
            value={form.category}
            onChange={set("category")}
            className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border border-surface-700 text-surface-100 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors duration-150"
          >
            {ACTIVITY_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Location (optional)"
          placeholder="e.g. Rue de Rivoli, Paris"
          value={form.location}
          onChange={set("location")}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Time"
            type="time"
            value={form.startTime}
            onChange={set("startTime")}
          />
          <Input
            label="End Time"
            type="time"
            value={form.endTime}
            onChange={set("endTime")}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Notes (optional)</label>
          <textarea
            value={form.notes}
            onChange={set("notes")}
            rows={3}
            placeholder="Booking references, tips, etc."
            className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border border-surface-700 text-surface-100 placeholder-surface-500 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors duration-150 resize-none"
          />
        </div>
      </form>
    </Modal>
  );
};

export default EditActivityModal;
