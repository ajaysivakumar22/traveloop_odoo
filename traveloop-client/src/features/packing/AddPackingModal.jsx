// src/features/packing/AddPackingModal.jsx
import { useState, useEffect } from "react";
import { useUiStore } from "../../store/uiStore.js";
import { usePackingStore } from "../../store/packingStore.js";
import { addPackingItem } from "../../api/packingApi.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";

export const PACKING_CATEGORIES = [
  { value: "CLOTHING", label: "Clothing" },
  { value: "TOILETRIES", label: "Toiletries" },
  { value: "ELECTRONICS", label: "Electronics" },
  { value: "DOCUMENTS", label: "Documents" },
  { value: "HEALTH", label: "Health & Medical" },
  { value: "MISC", label: "Miscellaneous" },
];

const initialForm = {
  label: "",
  category: "CLOTHING",
};

const AddPackingModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { addItem } = usePackingStore();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const isOpen = activeModal === "ADD_PACKING";
  const tripId = modalData?.tripId;

  useEffect(() => {
    if (isOpen) {
      setForm({ ...initialForm, category: modalData?.defaultCategory || "CLOTHING" });
      setErrors({});
    }
  }, [isOpen, modalData]);

  const validate = () => {
    const newErrors = {};
    if (!form.label.trim()) newErrors.label = "Item name is required";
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

    if (!tripId) return;

    setLoading(true);
    try {
      const payload = {
        label: form.label.trim(),
        category: form.category,
      };

      const { data } = await addPackingItem(tripId, payload);
      addItem(data.data.item);
      
      toast.success("Item added to checklist");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Add Packing Item"
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={closeModal} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            Add Item
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Item Name"
          placeholder="e.g. Passports"
          value={form.label}
          onChange={set("label")}
          error={errors.label}
          autoFocus
          required
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Category</label>
          <select
            value={form.category}
            onChange={set("category")}
            className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border border-surface-700 text-surface-100 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors duration-150"
          >
            {PACKING_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </form>
    </Modal>
  );
};

export default AddPackingModal;
