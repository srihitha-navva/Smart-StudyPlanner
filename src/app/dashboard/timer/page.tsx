"use client"

import { useState, useEffect } from "react"
import { Play, Pause, RotateCcw, Settings, Coffee, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type TimerMode = "pomodoro" | "shortBreak" | "longBreak"

const TIME_SETTINGS = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

export default function TimerPage() {
  const [mode, setMode] = useState<TimerMode>("pomodoro")
  const [timeLeft, setTimeLeft] = useState(TIME_SETTINGS.pomodoro)
  const [isActive, setIsActive] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
      if (mode === "pomodoro") {
        setSessionsCompleted((s) => s + 1)
        if (sessionsCompleted > 0 && (sessionsCompleted + 1) % 4 === 0) {
          switchMode("longBreak")
        } else {
          switchMode("shortBreak")
        }
      } else {
        switchMode("pomodoro")
      }
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft, mode, sessionsCompleted])

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode)
    setTimeLeft(TIME_SETTINGS[newMode])
    setIsActive(false)
  }

  const toggleTimer = () => setIsActive(!isActive)
  
  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(TIME_SETTINGS[mode])
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
  }

  const progress = ((TIME_SETTINGS[mode] - timeLeft) / TIME_SETTINGS[mode]) * 100
  const circleRadius = 120
  const circleCircumference = 2 * Math.PI * circleRadius
  const strokeDashoffset = circleCircumference - (progress / 100) * circleCircumference

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Focus Timer</h1>
          <p className="text-muted-foreground">Master your time with the Pomodoro technique.</p>
        </div>
        <Button variant="outline" size="icon">
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-8">
        <div className="flex gap-2 p-1 rounded-full glass-card">
          <Button 
            variant={mode === "pomodoro" ? "default" : "ghost"} 
            className="rounded-full gap-2 px-6"
            onClick={() => switchMode("pomodoro")}
          >
            <Brain className="h-4 w-4" /> Focus
          </Button>
          <Button 
            variant={mode === "shortBreak" ? "default" : "ghost"} 
            className="rounded-full gap-2 px-6"
            onClick={() => switchMode("shortBreak")}
          >
            <Coffee className="h-4 w-4" /> Short Break
          </Button>
          <Button 
            variant={mode === "longBreak" ? "default" : "ghost"} 
            className="rounded-full gap-2 px-6"
            onClick={() => switchMode("longBreak")}
          >
            <Coffee className="h-4 w-4" /> Long Break
          </Button>
        </div>

        <Card className="w-full max-w-md border-primary/20 glass-card">
          <CardContent className="flex flex-col items-center p-10 pt-12">
            <div className="relative flex items-center justify-center">
              {/* SVG Progress Ring */}
              <svg className="h-72 w-72 -rotate-90 transform">
                {/* Background Ring */}
                <circle
                  cx="144"
                  cy="144"
                  r={circleRadius}
                  className="stroke-muted fill-transparent"
                  strokeWidth="8"
                />
                {/* Progress Ring */}
                <circle
                  cx="144"
                  cy="144"
                  r={circleRadius}
                  className={`fill-transparent transition-all duration-1000 ease-linear ${
                    mode === "pomodoro" ? "stroke-primary" : "stroke-accent"
                  }`}
                  strokeWidth="8"
                  strokeDasharray={circleCircumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              </svg>
              
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-6xl font-extrabold tracking-tighter tabular-nums">
                  {formatTime(timeLeft)}
                </span>
                <span className="mt-2 text-sm font-medium text-muted-foreground">
                  {mode === "pomodoro" ? "Focus Session" : mode === "shortBreak" ? "Short Break" : "Long Break"}
                </span>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <Button 
                variant="outline" 
                size="icon" 
                className="h-14 w-14 rounded-full"
                onClick={resetTimer}
              >
                <RotateCcw className="h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                className="h-16 w-32 rounded-full text-lg shadow-lg hover:shadow-primary/25"
                onClick={toggleTimer}
              >
                {isActive ? (
                  <><Pause className="mr-2 h-5 w-5" /> Pause</>
                ) : (
                  <><Play className="mr-2 h-5 w-5" /> Start</>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-1">
          {[1, 2, 3, 4].map((dot) => (
            <div 
              key={dot} 
              className={`h-3 w-3 rounded-full ${
                sessionsCompleted >= dot ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {sessionsCompleted % 4} of 4 sessions completed before long break
        </p>
      </div>
    </div>
  )
}
