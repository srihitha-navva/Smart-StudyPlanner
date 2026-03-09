"use client"

import { useStudy } from "@/lib/context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, CheckCircle, Clock, TrendingUp, Sparkles, Trophy } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ProgressPage() {
  const { subjects, tasks, user } = useStudy()

  // Calculate generic statistics
  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.completed).length
  const overallCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  
  // Today's statistics
  const today = new Date().toISOString().split("T")[0]
  const todayTasks = tasks.filter(t => t.date === today)
  const todayCompletedTasks = todayTasks.filter(t => t.completed).length
  const todayCompletionRate = todayTasks.length > 0 ? Math.round((todayCompletedTasks / todayTasks.length) * 100) : 0

  // Quick estimation of hours (mocking 1 hour per task for simplicity if no duration is hard-parsed)
  // Let's assume each completed task is roughly 1 hour for the "Hours Studied" metric, 
  // or we can parse the duration string if we wanted to be more complex.
  const estimatedHoursStudied = completedTasks * 1.5

  const totalTopics = subjects.reduce((acc, curr) => acc + curr.topics, 0)
  const completedTopics = subjects.reduce((acc, curr) => acc + curr.completed, 0)
  const overallSubjectMastery = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Progress Tracker</h1>
          <p className="text-muted-foreground">Visualize your learning journey, {user?.name || "Guest"}.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Today's Tasks</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCompletedTasks}/{todayTasks.length}</div>
            <p className="text-xs text-muted-foreground">{todayCompletionRate}% completion</p>
          </CardContent>
        </Card>
        
        <Card className="glass-card bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Overall Mastery</CardTitle>
            <Trophy className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallSubjectMastery}%</div>
            <p className="text-xs text-muted-foreground">Across all subjects</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">All Time Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTasks}/{totalTasks}</div>
            <p className="text-xs text-muted-foreground">{overallCompletionRate}% completion rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Est. Hours Studied</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{estimatedHoursStudied}h</div>
            <p className="text-xs text-muted-foreground">Based on completed tasks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.length}</div>
            <p className="text-xs text-muted-foreground">Currently tracking</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Subject Mastery Breakdowns */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Subject Breakdown
            </CardTitle>
            <CardDescription>Your mastery level per subject topic count.</CardDescription>
          </CardHeader>
          <CardContent>
            {subjects.length === 0 ? (
               <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                <p>No subjects to track yet.</p>
                <Link href="/dashboard/subjects">
                  <Button variant="outline" className="mt-4">Add Subjects</Button>
                </Link>
             </div>
            ) : (
              <div className="space-y-6">
                {subjects.map(subject => {
                  const progressNum = subject.topics > 0 ? Math.round((subject.completed / subject.topics) * 100) : 0
                  return (
                    <div key={subject.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`h-3 w-3 rounded-full ${subject.color}`} />
                          <span className="text-sm font-medium">{subject.name}</span>
                        </div>
                        <span className="text-sm font-bold">{progressNum}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                        <div className={`h-full ${subject.color}`} style={{ width: `${progressNum}%` }}></div>
                      </div>
                      <p className="text-xs text-right text-muted-foreground">{subject.completed} out of {subject.topics} topics</p>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Insight Mockup */}
        <Card className="col-span-1 border-primary/20 bg-primary/5">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Insights
            </CardTitle>
            <CardDescription>Generated based on your recent activity.</CardDescription>
          </CardHeader>
          <CardContent>
            {subjects.length === 0 ? (
               <div className="flex items-center justify-center p-6 text-muted-foreground text-center">
                 Add subjects and complete tasks to generate insights.
               </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg bg-background p-4 shadow-sm border">
                  <h4 className="font-semibold mb-1 text-sm">Focus Recommendation</h4>
                  <p className="text-sm text-muted-foreground">
                    Based on your low completion rate in <strong>{subjects.reduce((prev, curr) => (curr.completed/curr.topics) < (prev.completed/prev.topics) ? curr : prev).name}</strong>, consider using the Pomodoro timer to dedicate 2 uninterrupted hours to this subject tomorrow.
                  </p>
                </div>

                <div className="rounded-lg bg-background p-4 shadow-sm border">
                  <h4 className="font-semibold mb-1 text-sm">Pacing Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    You are completing an average of {completedTasks > 0 ? '2.5' : '0'} tasks per study session. At this rate, you'll be well-prepared for your upcoming exams. Keep up the consistency!
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
