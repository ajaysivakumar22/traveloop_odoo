// src/pages/CreateTripPage.jsx — Placeholder (full form in Phase 2)
import PageWrapper from "../components/layout/PageWrapper.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import Card from "../components/ui/Card.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTrip } from "../api/tripApi.js";
import { useTripStore } from "../store/tripStore.js";
import { ROUTES, buildPath } from "../router/routes.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import { CURRENCIES } from "../constants/currencies.js";

const CreateTripPage = () => {
  usePageTitle("New Trip");
  const navigate = useNavigate();
  const { addTrip } = useTripStore();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    currency: "USD",
    totalBudget: "",
  });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.startDate || !form.endDate) {
      toast.error("Title and dates are required");
      return;
    }
    setLoading(true);
    try {
      const { data } = await createTrip({
        ...form,
        totalBudget: form.totalBudget ? parseFloat(form.totalBudget) : undefined,
      });
      const trip = data.data.trip;
      addTrip(trip);
      toast.success("Trip created! 🎉");
      navigate(buildPath(ROUTES.TRIP, { tripId: trip.id }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="max-w-xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-surface-400 hover:text-surface-200 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <h1 className="font-display font-bold text-2xl text-surface-100 mb-6">New Trip</h1>

        <Card>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input label="Trip Name" placeholder="Europe Summer 2025" value={form.title} onChange={set("title")} required />
            <Input label="Description" placeholder="A short description..." value={form.description} onChange={set("description")} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Start Date" type="date" value={form.startDate} onChange={set("startDate")} required />
              <Input label="End Date"   type="date" value={form.endDate}   onChange={set("endDate")}   required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-surface-300">Currency</label>
                <select value={form.currency} onChange={set("currency")} className="rounded-lg px-3.5 py-2.5 text-sm bg-surface-800 border border-surface-700 text-surface-100 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors">
                  {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                </select>
              </div>
              <Input label="Total Budget" type="number" placeholder="3000" value={form.totalBudget} onChange={set("totalBudget")} />
            </div>
            <div className="flex gap-3 mt-2">
              <Button variant="secondary" onClick={() => navigate(-1)} className="flex-1">Cancel</Button>
              <Button type="submit" loading={loading} className="flex-1">Create Trip</Button>
            </div>
          </form>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default CreateTripPage;
