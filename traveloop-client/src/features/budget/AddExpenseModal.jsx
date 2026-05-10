// src/features/budget/AddExpenseModal.jsx
import { useState, useEffect } from "react";
import { useUiStore } from "../../store/uiStore.js";
import { useBudgetStore } from "../../store/budgetStore.js";
import { addBudgetItem } from "../../api/budgetApi.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";

export const BUDGET_CATEGORIES = [
  { value: "FLIGHTS", label: "Flights", color: "#3b82f6" },
  { value: "ACCOMMODATION", label: "Accommodation", color: "#8b5cf6" },
  { value: "FOOD", label: "Food & Dining", color: "#f59e0b" },
  { value: "TRANSPORT", label: "Transport", color: "#10b981" },
  { value: "ACTIVITIES", label: "Activities", color: "#ec4899" },
  { value: "SHOPPING", label: "Shopping", color: "#06b6d4" },
  { value: "MISC", label: "Miscellaneous", color: "#64748b" },
];

const initialForm = {
  label: "",
  amount: "",
  category: "MISC",
  date: "",
  notes: "",
};

const AddExpenseModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { addItem } = useBudgetStore();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const isOpen = activeModal === "ADD_EXPENSE";
  const tripId = modalData?.tripId;

  useEffect(() => {
    if (isOpen) {
      setForm(initialForm);
      setErrors({});
    }
  }, [isOpen]);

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
        amount: parseFloat(form.amount),
        category: form.category,
        date: form.date ? new Date(form.date).toISOString() : undefined,
        notes: form.notes.trim() || undefined,
      };

      const { data } = await addBudgetItem(tripId, payload);
      addItem(data.data.item);
      
      toast.success("Expense added");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Add Expense"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={closeModal} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            Save Expense
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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

export default AddExpenseModal;
