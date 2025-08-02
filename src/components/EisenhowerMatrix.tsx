import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Task } from './TaskCard';

interface EisenhowerMatrixProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
  className?: string;
}

const quadrantConfig = {
  urgent_important: {
    title: 'Do First',
    subtitle: 'Urgent & Important',
    bgColor: 'bg-destructive/10 border-destructive/20',
    textColor: 'text-destructive',
    icon: '🚨'
  },
  important_not_urgent: {
    title: 'Schedule',
    subtitle: 'Important, Not Urgent',
    bgColor: 'bg-primary/10 border-primary/20',
    textColor: 'text-primary',
    icon: '📅'
  },
  urgent_not_important: {
    title: 'Delegate',
    subtitle: 'Urgent, Not Important',
    bgColor: 'bg-accent/20 border-accent/30',
    textColor: 'text-accent-foreground',
    icon: '🤝'
  },
  not_urgent_not_important: {
    title: 'Eliminate',
    subtitle: 'Neither Urgent nor Important',
    bgColor: 'bg-muted/50 border-muted',
    textColor: 'text-muted-foreground',
    icon: '🗑️'
  }
};

export function EisenhowerMatrix({ tasks, onTaskClick, className }: EisenhowerMatrixProps) {
  const categorizeTask = (task: Task) => {
    const isUrgent = task.priority === 'urgent' || task.priority === 'high';
    const isImportant = task.category === 'work' || task.category === 'health';
    
    if (isUrgent && isImportant) return 'urgent_important';
    if (isImportant && !isUrgent) return 'important_not_urgent';
    if (isUrgent && !isImportant) return 'urgent_not_important';
    return 'not_urgent_not_important';
  };

  const categorizedTasks = {
    urgent_important: tasks.filter(t => categorizeTask(t) === 'urgent_important'),
    important_not_urgent: tasks.filter(t => categorizeTask(t) === 'important_not_urgent'),
    urgent_not_important: tasks.filter(t => categorizeTask(t) === 'urgent_not_important'),
    not_urgent_not_important: tasks.filter(t => categorizeTask(t) === 'not_urgent_not_important')
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🎯</span>
          Eisenhower Matrix
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Organize tasks by urgency and importance
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(quadrantConfig).map(([key, config]) => {
            const quadrantTasks = categorizedTasks[key as keyof typeof categorizedTasks];
            
            return (
              <div
                key={key}
                className={`p-4 rounded-lg border ${config.bgColor} min-h-[200px]`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{config.icon}</span>
                  <div>
                    <h3 className={`font-semibold ${config.textColor}`}>
                      {config.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {config.subtitle}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {quadrantTasks.length === 0 ? (
                    <p className="text-xs text-muted-foreground italic">
                      No tasks in this quadrant
                    </p>
                  ) : (
                    quadrantTasks.slice(0, 3).map((task) => (
                      <div
                        key={task.id}
                        className={`p-2 bg-background/80 rounded border cursor-pointer hover:bg-background transition-colors ${
                          task.completed ? 'opacity-60' : ''
                        }`}
                        onClick={() => onTaskClick?.(task)}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-xs font-medium line-clamp-2 ${
                            task.completed ? 'line-through' : ''
                          }`}>
                            {task.title}
                          </p>
                          <Badge 
                            variant="outline" 
                            className="text-xs shrink-0"
                          >
                            {task.priority}
                          </Badge>
                        </div>
                        {task.dueDate && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Due: {task.dueDate.toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                  
                  {quadrantTasks.length > 3 && (
                    <p className="text-xs text-muted-foreground">
                      +{quadrantTasks.length - 3} more tasks
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}