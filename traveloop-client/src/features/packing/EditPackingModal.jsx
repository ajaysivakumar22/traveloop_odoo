// src/features/packing/EditPackingModal.jsx
import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useUiStore } from "../../store/uiStore.js";
import { usePackingStore } from "../../store/packingStore.js";
import { updatePackingItem, deletePackingItem } from "../../api/packingApi.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";
import { PACKING_CATEGORIES } from "./AddPackingModal.jsx";

const EditPackingModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { updateItem, removeItem } = usePackingStore();
  
  const isOpen = activeModal === "EDIT_PACKING";
  const tripId = modalData?.tripId;
  const item = modalData?.item;

  const [form, setForm] = useState({
    label: "",
    category: "CLOTHING",
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (isOpen && item) {
      setForm({
        label: item.label || "",
        category: item.category || "CLOTHING",
      });
      setErrors({});
      setConfirmDelete(false);
    }
  }, [isOpen, item]);

  const validate = () => {
    const newErrors = {};
    if (!form.label.trim()) newErrors.label = "Item name is required";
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

    if (!tripId || !item) return;

    setLoading(true);
    try {
      const payload = {
        label: form.label.trim(),
        category: form.category,
      };

      const { data } = await updatePackingItem(tripId, item.id, payload);
      updateItem(data.data.item);
      toast.success("Item updated");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update item");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deletePackingItem(tripId, item.id);
      removeItem(item.id);
      toast.success("Item deleted");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Edit Packing Item"
      size="sm"
      footer={
        confirmDelete ? (
          <div className="flex w-full items-center justify-between gap-3 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
            <span className="text-sm text-red-400 font-medium ml-1">Delete item?</span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)} disabled={loading}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleDelete} loading={loading}>
                Delete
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
              title="Delete Item"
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
          label="Item Name"
          value={form.label}
          onChange={set("label")}
          error={errors.label}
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

export default EditPackingModal;
