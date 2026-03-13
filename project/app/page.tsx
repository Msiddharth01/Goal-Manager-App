'use client';

import { useEffect, useState } from 'react';
import { Goal } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Plus, Target } from 'lucide-react';
import { GoalForm } from '@/components/GoalForm';
import { GoalList } from '@/components/GoalList';
import { StatsPanel } from '@/components/StatsPanel';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';

export default function Home() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [goalToDelete, setGoalToDelete] = useState<string | null>(null);

  const fetchGoals = async () => {
    try {
      const response = await fetch('/api/goals');
      if (!response.ok) throw new Error('Failed to fetch goals');
      const data = await response.json();
      setGoals(data);
    } catch (error) {
      toast.error('Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleCreateGoal = async (goalData: Partial<Goal>) => {
    try {
      const response = await fetch('/api/goals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(goalData),
      });

      if (!response.ok) throw new Error('Failed to create goal');
      const newGoal = await response.json();
      setGoals([newGoal, ...goals]);
      toast.success('Goal created successfully');
    } catch (error) {
      toast.error('Failed to create goal');
    }
  };

  const handleUpdateGoal = async (goalData: Partial<Goal>) => {
    if (!editingGoal) return;

    try {
      const response = await fetch(`/api/goals/${editingGoal.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(goalData),
      });

      if (!response.ok) throw new Error('Failed to update goal');
      const updatedGoal = await response.json();
      setGoals(goals.map((g) => (g.id === updatedGoal.id ? updatedGoal : g)));
      toast.success('Goal updated successfully');
      setEditingGoal(null);
    } catch (error) {
      toast.error('Failed to update goal');
    }
  };

  const handleDeleteGoal = async () => {
    if (!goalToDelete) return;

    try {
      const response = await fetch(`/api/goals/${goalToDelete}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete goal');
      setGoals(goals.filter((g) => g.id !== goalToDelete));
      toast.success('Goal deleted successfully');
    } catch (error) {
      toast.error('Failed to delete goal');
    } finally {
      setDeleteModalOpen(false);
      setGoalToDelete(null);
    }
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    try {
      const response = await fetch(`/api/goals/${id}/complete`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
      });

      if (!response.ok) throw new Error('Failed to update goal');
      const updatedGoal = await response.json();
      setGoals(goals.map((g) => (g.id === updatedGoal.id ? updatedGoal : g)));
      toast.success(
        completed ? 'Goal marked as complete' : 'Goal marked as pending'
      );
    } catch (error) {
      toast.error('Failed to update goal');
    }
  };

  const handleEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    setGoalToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingGoal(null);
  };

  const pendingGoals = goals.filter((g) => !g.completed);
  const completedGoals = goals.filter((g) => g.completed);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Target className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-3xl font-bold">Goal Manager</h1>
            </div>
          </div>
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Toaster />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <Target className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Goal Manager</h1>
              <p className="text-sm text-muted-foreground">
                Track and achieve your goals
              </p>
            </div>
          </div>
          <Button onClick={() => setFormOpen(true)} size="lg">
            <Plus className="h-4 w-4 mr-2" />
            Add Goal
          </Button>
        </div>

        <div className="space-y-8">
          <StatsPanel
            totalGoals={goals.length}
            completedGoals={completedGoals.length}
            pendingGoals={pendingGoals.length}
          />

          <GoalList
            goals={pendingGoals}
            title="Active Goals"
            emptyMessage="No active goals. Create your first goal to get started!"
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleComplete={handleToggleComplete}
          />

          {completedGoals.length > 0 && (
            <GoalList
              goals={completedGoals}
              title="Completed Goals"
              emptyMessage="No completed goals yet."
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          )}
        </div>
      </div>

      <GoalForm
        open={formOpen}
        onOpenChange={handleFormClose}
        onSubmit={editingGoal ? handleUpdateGoal : handleCreateGoal}
        editingGoal={editingGoal}
      />

      <ConfirmationModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={handleDeleteGoal}
        title="Delete Goal"
        description="Are you sure you want to delete this goal? This action cannot be undone."
      />
    </div>
  );
}
