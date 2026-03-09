"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BookOpen, CheckCircle, Clock, Plus, Trophy, MoreVertical, Pencil, Trash } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useStudy, Task } from "@/lib/context"
import Link from "next/link"

export default function DashboardPage() {
  const { subjects, tasks, addTask, editTask, deleteTask, toggleTaskCompletion, getTodayTasks, getSubjectById } = useStudy()
  
  // Modal states
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  
  // Form State
  const [title, setTitle] = useState("")
  const [subjectId, setSubjectId] = useState("")
  const [type, setType] = useState("")
  const [duration, setDuration] = useState("")
  const [time, setTime] = useState("")

  const todayTasks = getTodayTasks()
  const completedTasksCount = todayTasks.filter(t => t.completed).length
  const completionPercentage = todayTasks.length > 0 
    ? Math.round((completedTasksCount / todayTasks.length) * 100) 
    : 0

  const openAddModal = () => {
    setTitle("")
    setSubjectId("")
    setType("")
    setDuration("")
    setTime("")
    setIsAddOpen(true)
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !subjectId) return
    
    addTask({
      title, subjectId,
      type: type || "Study",
      duration: duration || "1h",
      time: time || "12:00 PM",
      date: new Date().toISOString().split("T")[0]
    })
    setIsAddOpen(false)
  }

  const openEditModal = (task: Task) => {
    setTitle(task.title)
    setSubjectId(task.subjectId)
    setType(task.type)
    setDuration(task.duration)
    setTime(task.time)
    setEditingTaskId(task.id)
  }

  const handleEditTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !subjectId || !editingTaskId) return
    
    editTask(editingTaskId, {
      title, subjectId, type, duration, time
    })
    setEditingTaskId(null)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground">Welcome back! Here's your study progress for today.</p>
        </div>
        
        <Button className="gap-2" onClick={openAddModal}>
          <Plus className="h-4 w-4" /> Add Task
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
            <Trophy className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0 Days</div>
            <p className="text-xs text-muted-foreground">Start building your streak!</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Today's Progress</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completionPercentage}%</div>
            <p className="text-xs text-muted-foreground">{completedTasksCount} of {todayTasks.length} tasks done</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <CheckCircle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tasks.length}</div>
            <p className="text-xs text-muted-foreground">Across all days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.length}</div>
            <p className="text-xs text-muted-foreground">Managed subjects</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 flex flex-col">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>You have {todayTasks.filter(t => !t.completed).length} tasks remaining for today.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-4">
              {todayTasks.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                  <p>No tasks scheduled for today.</p>
                  <Button variant="outline" className="mt-4" onClick={openAddModal}>Add your first task</Button>
                </div>
              ) : (
                todayTasks.map((item) => {
                  const subject = getSubjectById(item.subjectId)
                  
                  return (
                    <div key={item.id} className={`flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50 group ${item.completed ? 'opacity-50 bg-muted/20' : ''}`}>
                      <div className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg ${subject?.color.replace('bg-', 'bg-').replace('500', '100') || 'bg-primary/10'}`}>
                        <span className="text-xs font-bold leading-tight">{item.time}</span>
                      </div>
                      
                      <div className="space-y-1 flex-1 min-w-0">
                        <p className={`text-sm font-medium leading-none truncate ${item.completed ? 'line-through' : ''}`}>
                          {item.title}
                        </p>
                        <p className="text-sm text-muted-foreground truncate">
                          {subject?.name} • {item.type} • {item.duration}
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="rounded-full"
                          onClick={() => toggleTaskCompletion(item.id)}
                        >
                          <CheckCircle className={`h-5 w-5 ${item.completed ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`} />
                        </Button>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openEditModal(item)}>
                              <Pencil className="mr-2 h-4 w-4" /> Edit Task
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => deleteTask(item.id)}
                              className="text-red-600 focus:bg-red-50 focus:text-red-700 dark:focus:bg-red-950"
                            >
                              <Trash className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                    </div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
            <CardDescription>Track your completion rate per subject.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {subjects.length === 0 ? (
               <div className="text-center py-8 text-muted-foreground">
                <p>No subjects added yet.</p>
                <Link href="/dashboard/subjects">
                  <Button variant="link" className="mt-2 text-primary">Manage Subjects</Button>
                </Link>
             </div>
            ) : (
              subjects.map(subject => {
                const progressNum = subject.topics > 0 ? Math.round((subject.completed / subject.topics) * 100) : 0
                return (
                  <div key={subject.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                         <div className={`h-3 w-3 rounded-full ${subject.color}`} />
                         <span className="text-sm font-medium">{subject.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{progressNum}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                      <div className={`h-full ${subject.color}`} style={{ width: `${progressNum}%` }}></div>
                    </div>
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Task Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleAddTask}>
            <DialogHeader>
              <DialogTitle>Add New Task</DialogTitle>
              <DialogDescription>Create a task for today's schedule.</DialogDescription>
            </DialogHeader>
            <TaskFormFields 
              title={title} setTitle={setTitle}
              subjectId={subjectId} setSubjectId={setSubjectId}
              type={type} setType={setType}
              time={time} setTime={setTime}
              duration={duration} setDuration={setDuration}
              subjects={subjects}
            />
            <DialogFooter>
              <Button type="submit" disabled={subjects.length === 0 || !title}>Save Task</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Task Modal */}
      <Dialog open={!!editingTaskId} onOpenChange={(open) => !open && setEditingTaskId(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleEditTask}>
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
              <DialogDescription>Update your task details.</DialogDescription>
            </DialogHeader>
            <TaskFormFields 
              title={title} setTitle={setTitle}
              subjectId={subjectId} setSubjectId={setSubjectId}
              type={type} setType={setType}
              time={time} setTime={setTime}
              duration={duration} setDuration={setDuration}
              subjects={subjects}
            />
            <DialogFooter>
              <Button type="submit" disabled={!title}>Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function TaskFormFields({
  title, setTitle,
  subjectId, setSubjectId,
  type, setType,
  time, setTime,
  duration, setDuration,
  subjects
}: any) {
  return (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="title" className="text-right">What</Label>
        <Input id="title" placeholder="Read Chapter 4" className="col-span-3" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="subject" className="text-right">Subject</Label>
        <select 
          id="subject"
          className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={subjectId} onChange={(e) => setSubjectId(e.target.value)} required
        >
          <option value="" disabled>Select subject</option>
          {subjects.map((s: any) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>
      {subjects.length === 0 && (
        <div className="col-span-4 text-xs text-amber-500 text-right pr-2">
          Please add a subject first from the <Link href="/dashboard/subjects" className="underline">Subjects page</Link>.
        </div>
      )}
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="type" className="text-right">Type</Label>
        <Input id="type" placeholder="e.g. Review, Practice" className="col-span-3" value={type} onChange={e => setType(e.target.value)} />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="time" className="text-right">Time</Label>
        <Input id="time" type="time" className="col-span-3" value={time} onChange={e => setTime(e.target.value)} />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="duration" className="text-right">Duration</Label>
        <Input id="duration" placeholder="e.g. 2h, 45m" className="col-span-3" value={duration} onChange={e => setDuration(e.target.value)} />
      </div>
    </div>
  )
}

