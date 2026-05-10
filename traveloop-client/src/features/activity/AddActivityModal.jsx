// src/features/activity/AddActivityModal.jsx
import { useState, useEffect } from "react";
import { useUiStore } from "../../store/uiStore.js";
import { useItineraryStore } from "../../store/itineraryStore.js";
import { addActivity as createActivityApi } from "../../api/activityApi.js";
import { ACTIVITY_CATEGORIES } from "../../constants/activityCategories.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";

const initialForm = {
  title: "",
  category: "OTHER",
  location: "",
  startTime: "",
  endTime: "",
  notes: "",
};

const AddActivityModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { addActivity } = useItineraryStore();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const isOpen = activeModal === "ADD_ACTIVITY";
  const dayId = modalData?.dayId;

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setForm(initialForm);
      setErrors({});
    }
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    return newErrors;
  };

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!dayId) {
      toast.error("Error: No day selected");
      return;
    }

    setLoading(true);
    try {
      const { data } = await createActivityApi(dayId, {
        title: form.title.trim(),
        category: form.category,
        location: form.location.trim() || undefined,
        startTime: form.startTime || undefined,
        endTime: form.endTime || undefined,
        notes: form.notes.trim() || undefined,
      });
      
      const newActivity = data.data.activity;
      
      // Update local state instantly
      addActivity(dayId, newActivity);
      
      toast.success("Activity added");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add activity");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Add Activity"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={closeModal} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            Save Activity
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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

export default AddActivityModal;
