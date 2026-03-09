"use client"

import { useState } from "react"
import { Calendar as CalendarIcon, Clock, Sparkles, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useStudy } from "@/lib/context"
import Link from "next/link"

export default function SchedulePage() {
  const { subjects } = useStudy()
  const [isGenerating, setIsGenerating] = useState(false)
  const [scheduleGenerated, setScheduleGenerated] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setScheduleGenerated(true)
    }, 2000)
  }

  // Generate some dynamic mock tasks based on actual subjects if available
  const generateMockTimeline = () => {
    if (subjects.length === 0) return []
    
    // Pick first subject
    const subject1 = subjects[0]
    const subject2 = subjects.length > 1 ? subjects[1] : subjects[0]

    return [
      { time: '09:00 AM', title: `Session 1: ${subject1.name}`, desc: 'Deep work focus block' },
      { time: '09:30 AM', title: 'Short Break', desc: '5 min rest', break: true },
      { time: '09:35 AM', title: `Session 2: ${subject1.name}`, desc: 'Practice problems' },
      { time: '10:05 AM', title: 'Long Break', desc: '15 min coffee break', break: true },
      { time: '10:20 AM', title: `Session 3: ${subject2.name}`, desc: 'Review concepts' },
    ]
  }

  const mockTimeline = generateMockTimeline()

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Schedule Generator</h1>
          <p className="text-muted-foreground">Let AI optimize your study plan for maximum retention.</p>
        </div>
      </div>

      {!scheduleGenerated ? (
        <div className="flex flex-1 items-center justify-center">
          <Card className="w-full max-w-lg border-primary/20">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Generate New Schedule</CardTitle>
              <CardDescription>
                Input your constraints and let our AI build the perfect study plan based on spacing and interleaving techniques.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {subjects.length === 0 && (
                 <div className="bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 p-4 rounded-lg text-sm text-center">
                  You need to add subjects before generating a schedule. <br/>
                  <Link href="/dashboard/subjects" className="font-semibold underline mt-1 inline-block">Manage Subjects</Link>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Available Study Hours (Daily)</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="number" placeholder="e.g. 4" className="pl-9" defaultValue={4} disabled={subjects.length === 0} />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Focus Span (Minutes)</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="number" placeholder="e.g. 25" className="pl-9" defaultValue={25} disabled={subjects.length === 0} />
                </div>
                <p className="text-xs text-muted-foreground">Used for Pomodoro timer lengths.</p>
              </div>

              <Button 
                className="w-full gap-2 text-md h-12" 
                onClick={handleGenerate}
                disabled={isGenerating || subjects.length === 0}
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate AI Schedule
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Calendar View representation */}
          <Card className="overflow-hidden border-primary/20">
            <div className="h-2 w-full bg-gradient-to-r from-primary to-accent" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                This Week's Outlook
              </CardTitle>
              <CardDescription>Optimized for upcoming exams.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => {
                  const s = subjects[i % subjects.length]
                  if (!s) return null
                  
                  return (
                    <div key={day} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                      <div className="w-12 text-center">
                        <div className="text-sm font-semibold">{day}</div>
                        <div className="text-xs text-muted-foreground">{14 + i}</div>
                      </div>
                      <div className="flex-1 space-y-2">
                          <div className={`rounded border-l-4 px-3 py-1.5 text-xs ${s.color.replace('bg-', 'border-')} ${s.color.replace('bg-', 'bg-').replace('500', '500/10')} text-foreground font-medium`}>
                            <strong>09:00 AM</strong> - {s.name} (2h)
                          </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Timeline View */}
          <Card>
            <CardHeader>
              <CardTitle>Timeline Details (Today)</CardTitle>
              <CardDescription>Your generated schedule, broken down by Pomodoro sessions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative border-l ml-3 space-y-8 pb-4">
                {mockTimeline.map((item, i) => (
                  <div key={i} className="relative pl-6">
                    <span className={`absolute -left-2 top-1 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-background ${item.break ? 'bg-muted' : 'bg-primary'}`}>
                      {item.break ? '' : <CheckCircle2 className="h-3 w-3 text-white" />}
                    </span>
                    <h3 className={`font-semibold leading-none ${item.break ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {item.title} <span className="text-xs font-normal text-muted-foreground ml-2">{item.time}</span>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline" onClick={() => setScheduleGenerated(false)}>
                Regenerate Schedule
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
