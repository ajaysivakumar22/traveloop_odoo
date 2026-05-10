// src/features/budget/EditExpenseModal.jsx
import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useUiStore } from "../../store/uiStore.js";
import { useBudgetStore } from "../../store/budgetStore.js";
import { updateBudgetItem, deleteBudgetItem } from "../../api/budgetApi.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";
import { BUDGET_CATEGORIES } from "./AddExpenseModal.jsx";

const EditExpenseModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { updateItem, removeItem } = useBudgetStore();
  
  const isOpen = activeModal === "EDIT_EXPENSE";
  const tripId = modalData?.tripId;
  const item = modalData?.item;

  const [form, setForm] = useState({
    label: "",
    amount: "",
    category: "MISC",
    date: "",
    notes: "",
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (isOpen && item) {
      setForm({
        label: item.label || "",
        amount: item.amount || "",
        category: item.category || "MISC",
        date: item.date ? new Date(item.date).toISOString().split('T')[0] : "",
        notes: item.notes || "",
      });
      setErrors({});
      setConfirmDelete(false);
    }
  }, [isOpen, item]);

  const validate = () => {
    const newErrors = {};
    if (!form.label.trim()) newErrors.label = "Description is required";
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = "Valid amount is required";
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
        amount: parseFloat(form.amount),
        category: form.category,
        date: form.date ? new Date(form.date).toISOString() : null,
        notes: form.notes.trim() || null,
      };

      const { data } = await updateBudgetItem(tripId, item.id, payload);
      updateItem(data.data.item);
      toast.success("Expense updated");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update expense");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteBudgetItem(tripId, item.id);
      removeItem(item.id);
      toast.success("Expense deleted");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Edit Expense"
      size="md"
      footer={
        confirmDelete ? (
          <div className="flex w-full items-center justify-between gap-3 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
            <span className="text-sm text-red-400 font-medium ml-1">Delete this expense?</span>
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
              title="Delete Expense"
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
          label="Description"
          placeholder="e.g. Dinner at Luigi's"
          value={form.label}
          onChange={set("label")}
          error={errors.label}
          required
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={set("amount")}
            error={errors.amount}
            required
          />
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={set("date")}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Category</label>
          <select
            value={form.category}
            onChange={set("category")}
            className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border border-surface-700 text-surface-100 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors duration-150"
          >
            {BUDGET_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Notes (optional)</label>
          <textarea
            value={form.notes}
            onChange={set("notes")}
            rows={2}
            placeholder="Additional details..."
            className="w-full rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border border-surface-700 text-surface-100 placeholder-surface-500 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors duration-150 resize-none"
          />
        </div>
      </form>
    </Modal>
  );
};

export default EditExpenseModal;
