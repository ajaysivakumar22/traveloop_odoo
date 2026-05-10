// src/pages/NotesPage.jsx
import { useEffect } from "react";
import { Plus, StickyNote, Clock } from "lucide-react";
import { useTripStore } from "../store/tripStore.js";
import { useNotesStore } from "../store/notesStore.js";
import { useUiStore } from "../store/uiStore.js";
import { getNotes } from "../api/notesApi.js";
import { formatDate } from "../utils/formatDate.js";
import EmptyState from "../components/ui/EmptyState.jsx";
import Button from "../components/ui/Button.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import AddNoteModal from "../features/notes/AddNoteModal.jsx";
import EditNoteModal from "../features/notes/EditNoteModal.jsx";
import toast from "react-hot-toast";

const NotesPage = () => {
  const { activeTrip } = useTripStore();
  const { notes, setNotes, isLoading, setLoading } = useNotesStore();
  const { openModal } = useUiStore();

  useEffect(() => {
    if (!activeTrip) return;
    const fetchNotes = async () => {
      setLoading(true);
      try {
        const { data } = await getNotes(activeTrip.id);
        setNotes(data.data.notes || []);
      } catch (err) {
        toast.error("Failed to load notes");
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [activeTrip, setNotes, setLoading]);

  if (isLoading && notes.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <Skeleton className="w-48 h-8" />
            <Skeleton className="w-64 h-4" />
          </div>
          <Skeleton className="w-32 h-10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Skeleton key={i} className="h-48 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header Actions */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-100">Travel Journal</h1>
          <p className="text-sm text-surface-400 mt-1">Capture your thoughts, ideas, and memories</p>
        </div>
        <Button icon={Plus} onClick={() => openModal("ADD_NOTE", { tripId: activeTrip?.id })}>
          New Note
        </Button>
      </div>

      {notes.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={StickyNote}
            title="No notes yet"
            description="Start your travel journal by writing your first entry."
            action={<Button icon={Plus} onClick={() => openModal("ADD_NOTE", { tripId: activeTrip?.id })}>Create Note</Button>}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4 items-start">
          {notes.slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(note => (
            <div 
              key={note.id} 
              onClick={() => openModal("EDIT_NOTE", { tripId: activeTrip?.id, note })}
              className="bg-surface-900/60 backdrop-blur-md border border-surface-800 rounded-2xl p-5 shadow-sm hover:border-brand-500/50 hover:shadow-brand-500/10 hover:shadow-lg transition-all duration-200 group cursor-pointer flex flex-col h-full"
            >
              <h3 className="font-semibold text-lg text-surface-100 font-display line-clamp-2 leading-tight">
                {note.title}
              </h3>
              <div className="flex items-center gap-1.5 text-xs font-medium text-surface-500 mt-2 mb-4">
                <Clock className="w-3.5 h-3.5" />
                {formatDate(note.createdAt, "MMM d, yyyy • h:mm a")}
              </div>
              <div className="text-sm text-surface-300 whitespace-pre-wrap line-clamp-6 flex-1">
                {note.content}
              </div>
            </div>
          ))}
        </div>
      )}

      <AddNoteModal />
      <EditNoteModal />
    </div>
  );
};

export default NotesPage;
