'use client';

import { useState } from 'react';
import { Goal } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Pencil, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string, completed: boolean) => void;
}

export function GoalCard({
  goal,
  onEdit,
  onDelete,
  onToggleComplete,
}: GoalCardProps) {
  const [isChecked, setIsChecked] = useState(goal.completed);

  const handleCheckChange = (checked: boolean) => {
    setIsChecked(checked);
    onToggleComplete(goal.id, checked);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'default';
      case 'Low':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Card
      className={`transition-all hover:shadow-md ${
        goal.completed ? 'opacity-60 bg-muted/50' : ''
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3 flex-1">
            <Checkbox
              checked={isChecked}
              onCheckedChange={handleCheckChange}
              className="mt-1"
            />
            <div className="flex-1">
              <CardTitle
                className={`text-lg ${
                  goal.completed ? 'line-through text-muted-foreground' : ''
                }`}
              >
                {goal.title}
              </CardTitle>
            </div>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(goal)}
              className="h-8 w-8"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(goal.id)}
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {goal.description && (
          <p
            className={`text-sm mb-3 ${
              goal.completed ? 'line-through text-muted-foreground' : 'text-muted-foreground'
            }`}
          >
            {goal.description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={getPriorityColor(goal.priority)}>
            {goal.priority}
          </Badge>
          {goal.due_date && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{format(new Date(goal.due_date), 'MMM dd, yyyy')}</span>
            </div>
          )}
          {goal.completed && (
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Completed
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
