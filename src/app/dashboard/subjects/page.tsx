"use client"

import { useState } from "react"
import { BookOpen, Calendar, ChevronRight, MoreVertical, Plus, Check, Pencil, Trash, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useStudy, Difficulty, Subject, Topic } from "@/lib/context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"

export default function SubjectsPage() {
  const { subjects, addSubject, editSubject, deleteSubject } = useStudy()
  
  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null)
  const [viewingTopicsSubjectId, setViewingTopicsSubjectId] = useState<string | null>(null)
  
  // Form State for Add/Edit
  const [name, setName] = useState("")
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium")
  const [examDate, setExamDate] = useState("")
  const [topicsCount, setTopicsCount] = useState(10)

  // Handlers for Add Modal
  const openAddModal = () => {
    setName("")
    setDifficulty("Medium")
    setExamDate(new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0])
    setTopicsCount(10)
    setIsAddOpen(true)
  }

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name) return
    addSubject({ name, difficulty, examDate, topics: topicsCount, color: "" })
    setIsAddOpen(false)
  }

  // Handlers for Edit Modal
  const openEditModal = (subject: Subject) => {
    setName(subject.name)
    setDifficulty(subject.difficulty)
    setExamDate(subject.examDate)
    setTopicsCount(subject.topics)
    setEditingSubjectId(subject.id)
  }

  const handleEditSubject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !editingSubjectId) return
    editSubject(editingSubjectId, { name, difficulty, examDate, topics: topicsCount })
    setEditingSubjectId(null)
  }

  // Derived state for the active viewing subject
  const activeSubject = viewingTopicsSubjectId ? subjects.find(s => s.id === viewingTopicsSubjectId) : null

  const handleToggleTopic = (subjectId: string, topicId: string, currentStatus: boolean) => {
    const subject = subjects.find(s => s.id === subjectId)
    if (!subject) return
    const newTopicsList = subject.topicsList.map(t => t.id === topicId ? { ...t, completed: !currentStatus } : t)
    editSubject(subjectId, { topicsList: newTopicsList })
  }

  const handleRenameTopic = (subjectId: string, topicId: string, newName: string) => {
    const subject = subjects.find(s => s.id === subjectId)
    if (!subject) return
    const newTopicsList = subject.topicsList.map(t => t.id === topicId ? { ...t, name: newName } : t)
    editSubject(subjectId, { topicsList: newTopicsList })
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subjects</h1>
          <p className="text-muted-foreground">Manage your study materials and tracking topics.</p>
        </div>
        
        <Button className="gap-2" onClick={openAddModal}>
          <Plus className="h-4 w-4" /> Add Subject
        </Button>
      </div>

      {/* Grid of Subjects */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {subjects.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center p-12 text-center rounded-xl border border-dashed text-muted-foreground">
            <BookOpen className="h-12 w-12 mb-4 text-muted/50" />
            <h3 className="text-lg font-semibold mb-2 text-foreground">No subjects yet</h3>
            <p className="max-w-sm mb-6">Add your first subject to start tracking your progress and generating study timelines.</p>
            <Button variant="outline" onClick={openAddModal}>Add your first subject</Button>
          </div>
        ) : (
          subjects.map((subject) => (
            <Card key={subject.id} className="group overflow-hidden flex flex-col box-border border-border/40">
              <div className={`h-2 w-full ${subject.color}`} />
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-xl">{subject.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    Exam: {new Date(subject.examDate).toLocaleDateString()}
                  </CardDescription>
                </div>
                
                {/* Options Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground hover:text-foreground">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEditModal(subject)}>
                      <Pencil className="mr-2 h-4 w-4" /> Edit Subject
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => deleteSubject(subject.id)}
                      className="text-red-600 focus:bg-red-50 focus:text-red-700 dark:focus:bg-red-950"
                    >
                      <Trash className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      {subject.completed} / {subject.topics} topics
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                        subject.difficulty === 'Hard' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                        subject.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                        'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                      }`}>
                        {subject.difficulty}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      {subject.topics > 0 ? Math.round((subject.completed / subject.topics) * 100) : 0}% Complete
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 gap-1 opacity-0 transition-opacity group-hover:opacity-100 -mr-2"
                      onClick={() => setViewingTopicsSubjectId(subject.id)}
                    >
                      View Topics <ChevronRight className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                    <div 
                      className={`h-full ${subject.color}`} 
                      style={{ width: `${subject.topics > 0 ? (subject.completed / subject.topics) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Add Subject Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleAddSubject}>
            <DialogHeader>
              <DialogTitle>Add New Subject</DialogTitle>
              <DialogDescription>Create a new subject to track its progress and tasks.</DialogDescription>
            </DialogHeader>
            <SubjectFormFields 
              name={name} setName={setName}
              difficulty={difficulty} setDifficulty={setDifficulty}
              examDate={examDate} setExamDate={setExamDate}
              topicsCount={topicsCount} setTopicsCount={setTopicsCount}
            />
            <DialogFooter>
              <Button type="submit" disabled={!name}>Save Subject</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Subject Modal */}
      <Dialog open={!!editingSubjectId} onOpenChange={(open) => !open && setEditingSubjectId(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleEditSubject}>
            <DialogHeader>
              <DialogTitle>Edit Subject</DialogTitle>
              <DialogDescription>Update your subject details.</DialogDescription>
            </DialogHeader>
            <SubjectFormFields 
              name={name} setName={setName}
              difficulty={difficulty} setDifficulty={setDifficulty}
              examDate={examDate} setExamDate={setExamDate}
              topicsCount={topicsCount} setTopicsCount={setTopicsCount}
            />
            <DialogFooter>
              <Button type="submit" disabled={!name}>Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Topics Modal */}
      <Dialog open={!!viewingTopicsSubjectId} onOpenChange={(open) => !open && setViewingTopicsSubjectId(null)}>
        <DialogContent className="sm:max-w-[500px] max-h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className={`h-3 w-3 rounded-full ${activeSubject?.color}`} />
              {activeSubject?.name} Topics
            </DialogTitle>
            <DialogDescription>
              Check off completed topics or rename them.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto pr-2 py-4 space-y-3">
            {activeSubject?.topicsList && activeSubject.topicsList.length > 0 ? (
              activeSubject.topicsList.map((topic, i) => (
                <div key={topic.id} className="flex flex-row items-center gap-3 p-3 rounded-lg border bg-card/50 hover:bg-card transition-colors">
                  <Checkbox 
                    id={`topic-${topic.id}`}
                    checked={topic.completed}
                    onCheckedChange={() => handleToggleTopic(activeSubject.id, topic.id, topic.completed)}
                  />
                  <div className="flex-1">
                    <Input 
                      className={`h-8 border-transparent bg-transparent hover:border-input focus-visible:ring-1 ${topic.completed ? 'line-through text-muted-foreground' : ''}`}
                      value={topic.name}
                      onChange={(e) => handleRenameTopic(activeSubject.id, topic.id, e.target.value)}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No topics available.</p>
            )}
          </div>
          <DialogFooter className="mt-2">
            <Button variant="outline" onClick={() => setViewingTopicsSubjectId(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}

// Helper component for reusable form fields
function SubjectFormFields({
  name, setName,
  difficulty, setDifficulty,
  examDate, setExamDate,
  topicsCount, setTopicsCount
}: any) {
  return (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">Name</Label>
        <Input 
          id="name" placeholder="e.g. Organic Chemistry" className="col-span-3" 
          value={name} onChange={(e) => setName(e.target.value)} required
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="difficulty" className="text-right">Difficulty</Label>
        <select 
          id="difficulty"
          className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}
        >
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="date" className="text-right">Exam Date</Label>
        <Input 
          id="date" type="date" className="col-span-3" 
          value={examDate} onChange={(e) => setExamDate(e.target.value)} required
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="topics" className="text-right">Topics Count</Label>
        <Input 
          id="topics" type="number" min="1" className="col-span-3" 
          value={topicsCount} onChange={(e) => setTopicsCount(parseInt(e.target.value) || 1)}
        />
      </div>
    </div>
  )
}
