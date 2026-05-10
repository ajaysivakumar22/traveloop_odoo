// src/pages/BudgetPage.jsx
import { useEffect, useMemo } from "react";
import { Plus, Wallet, PieChart, TrendingUp, Calendar, Edit2 } from "lucide-react";
import { useTripStore } from "../store/tripStore.js";
import { useBudgetStore } from "../store/budgetStore.js";
import { useUiStore } from "../store/uiStore.js";
import { getBudget } from "../api/budgetApi.js";
import { BUDGET_CATEGORIES } from "../features/budget/AddExpenseModal.jsx";
import { PieChart as RechartsPie, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import EmptyState from "../components/ui/EmptyState.jsx";
import Button from "../components/ui/Button.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import AddExpenseModal from "../features/budget/AddExpenseModal.jsx";
import EditExpenseModal from "../features/budget/EditExpenseModal.jsx";
import toast from "react-hot-toast";

const BudgetPage = () => {
  const { activeTrip } = useTripStore();
  const { items, setItems, isLoading, setLoading } = useBudgetStore();
  const { openModal } = useUiStore();

  useEffect(() => {
    if (!activeTrip) return;
    const fetchBudget = async () => {
      setLoading(true);
      try {
        const { data } = await getBudget(activeTrip.id);
        setItems(data.data.items || []);
      } catch (err) {
        toast.error("Failed to load budget");
      } finally {
        setLoading(false);
      }
    };
    fetchBudget();
  }, [activeTrip, setItems, setLoading]);

  // Derived metrics
  const { totalCost, avgPerDay, chartData } = useMemo(() => {
    const total = items.reduce((sum, item) => sum + item.amount, 0);
    
    // Days calculation
    let days = 1;
    if (activeTrip?.startDate && activeTrip?.endDate) {
      const start = new Date(activeTrip.startDate);
      const end = new Date(activeTrip.endDate);
      const diffTime = Math.abs(end - start);
      days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }
    const avg = total / (days || 1);

    // Group by category
    const catMap = items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

    const mappedChartData = BUDGET_CATEGORIES.map(cat => ({
      name: cat.label,
      value: catMap[cat.value] || 0,
      color: cat.color,
    })).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

    return { totalCost: total, avgPerDay: avg, categoryData: catMap, chartData: mappedChartData };
  }, [items, activeTrip]);

  const formatCurrency = (amount) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  if (isLoading && items.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <Skeleton className="w-32 h-8" />
            <Skeleton className="w-64 h-4" />
          </div>
          <Skeleton className="w-32 h-10" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-80 rounded-2xl" />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-100">Budget</h1>
          <p className="text-sm text-surface-400 mt-1">Track and manage your trip expenses</p>
        </div>
        <Button icon={Plus} onClick={() => openModal("ADD_EXPENSE", { tripId: activeTrip?.id })}>
          Add Expense
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Wallet}
            title="No expenses yet"
            description="Start tracking your budget by adding your first expense."
            action={<Button icon={Plus} onClick={() => openModal("ADD_EXPENSE", { tripId: activeTrip?.id })}>Add Expense</Button>}
          />
        </div>
      ) : (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass p-5 rounded-2xl border border-surface-800 flex items-start gap-4">
              <div className="p-3 bg-brand-500/10 rounded-xl text-brand-400">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-400 mb-1">Total Expenses</p>
                <h3 className="text-2xl font-bold font-display text-surface-100">{formatCurrency(totalCost)}</h3>
              </div>
            </div>
            <div className="glass p-5 rounded-2xl border border-surface-800 flex items-start gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-400 mb-1">Average / Day</p>
                <h3 className="text-2xl font-bold font-display text-surface-100">{formatCurrency(avgPerDay)}</h3>
              </div>
            </div>
            <div className="glass p-5 rounded-2xl border border-surface-800 flex items-start gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                <PieChart className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-400 mb-1">Top Category</p>
                <h3 className="text-lg font-bold font-display text-surface-100 mt-1 truncate">
                  {chartData.length > 0 ? chartData[0].name : "N/A"}
                </h3>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-surface-900/60 backdrop-blur-md border border-surface-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-semibold text-surface-200 mb-6 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-brand-400" />
                Spending Breakdown
              </h3>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '12px' }}
                      itemStyle={{ color: '#f8fafc' }}
                    />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-surface-900/60 backdrop-blur-md border border-surface-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-semibold text-surface-200 mb-6 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-brand-400" />
                By Category
              </h3>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)}
                      cursor={{ fill: '#334155', opacity: 0.4 }}
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '12px' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Expenses List */}
          <div className="bg-surface-900/60 backdrop-blur-md border border-surface-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-surface-800 flex justify-between items-center bg-surface-900/80">
              <h3 className="text-base font-semibold text-surface-200">Recent Expenses</h3>
            </div>
            <div className="divide-y divide-surface-800/50 max-h-[400px] overflow-y-auto scrollbar-thin">
              {items.slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(item => {
                const catDef = BUDGET_CATEGORIES.find(c => c.value === item.category) || BUDGET_CATEGORIES[BUDGET_CATEGORIES.length - 1];
                return (
                  <div key={item.id} className="p-4 hover:bg-surface-800/50 transition-colors flex items-center justify-between group cursor-pointer" onClick={() => openModal("EDIT_EXPENSE", { tripId: activeTrip?.id, item })}>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${catDef.color}15`, color: catDef.color }}>
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-100">{item.label}</p>
                        <div className="flex items-center gap-2 text-xs text-surface-400 mt-0.5">
                          <span>{catDef.label}</span>
                          {item.date && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-surface-600" />
                              <span>{new Date(item.date).toLocaleDateString()}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-surface-100">{formatCurrency(item.amount)}</p>
                      <button 
                        className="text-xs text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 justify-end w-full mt-1"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      <AddExpenseModal />
      <EditExpenseModal />
    </div>
  );
};

export default BudgetPage;
