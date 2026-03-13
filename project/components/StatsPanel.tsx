'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, CircleCheck as CheckCircle2, Clock } from 'lucide-react';

interface StatsPanelProps {
  totalGoals: number;
  completedGoals: number;
  pendingGoals: number;
}

export function StatsPanel({
  totalGoals,
  completedGoals,
  pendingGoals,
}: StatsPanelProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Goals</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalGoals}</div>
          <p className="text-xs text-muted-foreground">All your goals</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{completedGoals}</div>
          <p className="text-xs text-muted-foreground">
            {totalGoals > 0
              ? `${Math.round((completedGoals / totalGoals) * 100)}% complete`
              : 'No goals yet'}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending</CardTitle>
          <Clock className="h-4 w-4 text-orange-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{pendingGoals}</div>
          <p className="text-xs text-muted-foreground">Goals in progress</p>
        </CardContent>
      </Card>
    </div>
  );
}
