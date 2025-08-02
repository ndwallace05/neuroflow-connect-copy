import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Circle, Clock, Zap, Star } from 'lucide-react';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'work' | 'personal' | 'health' | 'social';
  completed: boolean;
  dueDate?: Date;
  estimatedMinutes?: number;
  energyLevel: 'low' | 'medium' | 'high';
  tags?: string[];
  subtasks?: { id: string; title: string; completed: boolean }[];
}

interface TaskCardProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  className?: string;
}

const priorityColors = {
  low: 'bg-secondary text-secondary-foreground',
  medium: 'bg-accent text-accent-foreground',
  high: 'bg-primary text-primary-foreground',
  urgent: 'bg-destructive text-destructive-foreground'
};

const categoryIcons = {
  work: '💼',
  personal: '🏠',
  health: '💚',
  social: '👥'
};

const energyColors = {
  low: 'text-muted-foreground',
  medium: 'text-accent-foreground',
  high: 'text-success'
};

export function TaskCard({ task, onToggleComplete, onEdit, className }: TaskCardProps) {
  const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
  const totalSubtasks = task.subtasks?.length || 0;
  const progressPercentage = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  const isOverdue = task.dueDate && new Date() > task.dueDate && !task.completed;

  return (
    <Card className={`transition-all duration-300 hover:shadow-medium ${task.completed ? 'opacity-70' : ''} ${isOverdue ? 'border-destructive' : ''} ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onToggleComplete(task.id)}
              className="mt-1 shrink-0"
            >
              {task.completed ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </Button>
            
            <div className="flex-1 min-w-0">
              <CardTitle className={`text-base leading-tight ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                {task.title}
              </CardTitle>
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {task.description}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-lg">{categoryIcons[task.category]}</span>
            <Badge variant="secondary" className={priorityColors[task.priority]}>
              {task.priority}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Progress bar for subtasks */}
          {totalSubtasks > 0 && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Subtasks Progress</span>
                <span>{completedSubtasks}/{totalSubtasks}</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          )}

          {/* Task metadata */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {task.dueDate && (
              <div className={`flex items-center gap-1 ${isOverdue ? 'text-destructive' : ''}`}>
                <Clock className="h-3 w-3" />
                <span>
                  {task.dueDate.toLocaleDateString()}
                </span>
              </div>
            )}
            
            {task.estimatedMinutes && (
              <div className="flex items-center gap-1">
                <Zap className="h-3 w-3" />
                <span>{task.estimatedMinutes}m</span>
              </div>
            )}
            
            <div className={`flex items-center gap-1 ${energyColors[task.energyLevel]}`}>
              <Star className="h-3 w-3" />
              <span>Energy: {task.energyLevel}</span>
            </div>
          </div>

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {task.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onEdit(task)}
              className="flex-1"
            >
              Edit
            </Button>
            {!task.completed && (
              <Button 
                variant="calm" 
                size="sm"
                onClick={() => onToggleComplete(task.id)}
                className="flex-1"
              >
                Complete
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}