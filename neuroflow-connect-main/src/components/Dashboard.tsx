import React, { useState } from 'react';
import { TaskCard, Task } from './TaskCard';
import { ChatInterface } from './ChatInterface';
import { GamificationPanel } from './GamificationPanel';
import { EisenhowerMatrix } from './EisenhowerMatrix';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Brain,
  Target,
  Sparkles
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Sample data for demonstration
const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Complete quarterly presentation',
    description: 'Prepare slides for Q4 review meeting with stakeholders',
    priority: 'high',
    category: 'work',
    completed: false,
    dueDate: new Date('2024-02-10'),
    estimatedMinutes: 120,
    energyLevel: 'high',
    tags: ['presentation', 'important'],
    subtasks: [
      { id: '1a', title: 'Gather data', completed: true },
      { id: '1b', title: 'Create slides', completed: false },
      { id: '1c', title: 'Practice presentation', completed: false }
    ]
  },
  {
    id: '2',
    title: 'Doctor appointment',
    description: 'Annual checkup with Dr. Smith',
    priority: 'medium',
    category: 'health',
    completed: false,
    dueDate: new Date('2024-02-05'),
    estimatedMinutes: 60,
    energyLevel: 'low',
    tags: ['health', 'appointment']
  },
  {
    id: '3',
    title: 'Call mom',
    description: 'Weekly check-in call with family',
    priority: 'low',
    category: 'personal',
    completed: true,
    estimatedMinutes: 30,
    energyLevel: 'medium',
    tags: ['family', 'weekly']
  },
  {
    id: '4',
    title: 'Team standup',
    description: 'Daily team synchronization meeting',
    priority: 'medium',
    category: 'work',
    completed: false,
    dueDate: new Date('2024-02-03'),
    estimatedMinutes: 15,
    energyLevel: 'medium',
    tags: ['meeting', 'daily']
  },
  {
    id: '5',
    title: 'Meditation session',
    description: '10-minute mindfulness practice',
    priority: 'low',
    category: 'health',
    completed: false,
    estimatedMinutes: 10,
    energyLevel: 'low',
    tags: ['mindfulness', 'wellness']
  }
];

export function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();

  const handleToggleComplete = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));

    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      toast({
        title: "Task completed! 🎉",
        description: `You earned 25 XP for completing "${task.title}"`,
        variant: "default"
      });
    }
  };

  const handleEditTask = (task: Task) => {
    toast({
      title: "Edit task",
      description: "Task editing interface coming soon!",
    });
  };

  const handleTaskCreated = (newTask: any) => {
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title || 'New Task',
      description: newTask.description,
      priority: newTask.priority || 'medium',
      category: newTask.category || 'personal',
      completed: false,
      estimatedMinutes: newTask.estimatedMinutes,
      energyLevel: newTask.energyLevel || 'medium',
      tags: newTask.tags || []
    };
    setTasks(prev => [...prev, task]);
    
    toast({
      title: "Task created! ✨",
      description: `"${task.title}" has been added to your task list`,
    });
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => !t.completed);
  const todayTasks = tasks.filter(t => 
    t.dueDate && 
    t.dueDate.toDateString() === new Date().toDateString()
  );

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-calm bg-clip-text text-transparent">
                NeuroFlow Connect
              </h1>
              <p className="text-muted-foreground">
                Your neurodivergent-friendly task management companion
              </p>
            </div>
            <Button variant="gamified" size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              Add Task
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-2xl font-bold text-success">{completedTasks}</p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-2xl font-bold">{pendingTasks.length}</p>
                    <p className="text-xs text-muted-foreground">Pending</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-accent-foreground" />
                  <div>
                    <p className="text-2xl font-bold">{todayTasks.length}</p>
                    <p className="text-xs text-muted-foreground">Due Today</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-focus" />
                  <div>
                    <p className="text-2xl font-bold">{Math.round((completedTasks / totalTasks) * 100)}%</p>
                    <p className="text-xs text-muted-foreground">Completion</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="gap-2">
              <Target className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="matrix" className="gap-2">
              <Brain className="h-4 w-4" />
              Matrix
            </TabsTrigger>
            <TabsTrigger value="chat" className="gap-2">
              <Sparkles className="h-4 w-4" />
              AI Assistant
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Progress
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Tasks Column */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Your Tasks</h2>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Badge variant="secondary">
                      {pendingTasks.length} pending
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  {pendingTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggleComplete={handleToggleComplete}
                      onEdit={handleEditTask}
                    />
                  ))}
                  
                  {pendingTasks.length === 0 && (
                    <Card className="p-8 text-center">
                      <CheckCircle2 className="h-12 w-12 mx-auto text-success mb-4" />
                      <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                      <p className="text-muted-foreground">
                        Great job! You've completed all your pending tasks.
                      </p>
                    </Card>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                <GamificationPanel />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="matrix" className="space-y-6">
            <EisenhowerMatrix 
              tasks={tasks} 
              onTaskClick={handleEditTask}
            />
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ChatInterface 
                  onTaskCreated={handleTaskCreated}
                  className="h-[600px]"
                />
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      "Help me break down this big task"
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      "I'm feeling overwhelmed"
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      "Schedule my day"
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      "Celebrate my wins"
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GamificationPanel />
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tasks.filter(t => t.completed).slice(0, 5).map((task) => (
                    <div key={task.id} className="flex items-center gap-3 p-2 bg-success/5 rounded-lg">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{task.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Completed • +25 XP
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}