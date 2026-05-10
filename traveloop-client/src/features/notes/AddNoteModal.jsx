// src/features/notes/AddNoteModal.jsx
import { useState, useEffect } from "react";
import { useUiStore } from "../../store/uiStore.js";
import { useNotesStore } from "../../store/notesStore.js";
import { createNote } from "../../api/notesApi.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";

const initialForm = {
  title: "",
  content: "",
};

const AddNoteModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { addNote } = useNotesStore();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const isOpen = activeModal === "ADD_NOTE";
  const tripId = modalData?.tripId;

  useEffect(() => {
    if (isOpen) {
      setForm(initialForm);
      setErrors({});
    }
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.content.trim()) newErrors.content = "Content is required";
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
        title: form.title.trim(),
        content: form.content.trim(),
      };

      const { data } = await createNote(tripId, payload);
      addNote(data.data.note);
      
      toast.success("Note created");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="New Note"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={closeModal} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            Save Note
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Title"
          placeholder="e.g. Flight Booking Reference"
          value={form.title}
          onChange={set("title")}
          error={errors.title}
          autoFocus
          required
        />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Content <span className="text-red-400 ml-1">*</span></label>
          <textarea
            value={form.content}
            onChange={set("content")}
            rows={8}
            placeholder="Write your note here..."
            className={`w-full rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border text-surface-100 placeholder-surface-500 outline-none transition-colors duration-150 resize-y min-h-[160px] ${
              errors.content 
                ? "border-red-500 focus:border-red-400 focus:ring-2 focus:ring-red-500/20" 
                : "border-surface-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            }`}
            required
          />
          {errors.content && <p className="text-xs text-red-400">{errors.content}</p>}
        </div>
      </form>
    </Modal>
  );
};

export default AddNoteModal;
