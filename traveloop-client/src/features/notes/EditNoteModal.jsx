// src/features/notes/EditNoteModal.jsx
import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useUiStore } from "../../store/uiStore.js";
import { useNotesStore } from "../../store/notesStore.js";
import { updateNote, deleteNote } from "../../api/notesApi.js";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import toast from "react-hot-toast";

const EditNoteModal = () => {
  const { activeModal, modalData, closeModal } = useUiStore();
  const { updateNote: updateStoreNote, removeNote } = useNotesStore();
  
  const isOpen = activeModal === "EDIT_NOTE";
  const tripId = modalData?.tripId;
  const note = modalData?.note;

  const [form, setForm] = useState({
    title: "",
    content: "",
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (isOpen && note) {
      setForm({
        title: note.title || "",
        content: note.content || "",
      });
      setErrors({});
      setConfirmDelete(false);
    }
  }, [isOpen, note]);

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

  const handleUpdate = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (!tripId || !note) return;

    setLoading(true);
    try {
      const payload = {
        title: form.title.trim(),
        content: form.content.trim(),
      };

      const { data } = await updateNote(tripId, note.id, payload);
      updateStoreNote(data.data.note);
      toast.success("Note updated");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update note");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteNote(tripId, note.id);
      removeNote(note.id);
      toast.success("Note deleted");
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Edit Note"
      size="md"
      footer={
        confirmDelete ? (
          <div className="flex w-full items-center justify-between gap-3 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
            <span className="text-sm text-red-400 font-medium ml-1">Delete this note?</span>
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
              title="Delete Note"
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
          value={form.title}
          onChange={set("title")}
          error={errors.title}
          required
        />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-surface-300">Content <span className="text-red-400 ml-1">*</span></label>
          <textarea
            value={form.content}
            onChange={set("content")}
            rows={8}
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

export default EditNoteModal;
