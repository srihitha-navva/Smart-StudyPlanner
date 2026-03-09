"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useStudy } from "@/lib/context"
import Link from "next/link"
import { AlertCircle, Save, LogOut, Bell, Moon, Eye } from "lucide-react"

export default function SettingsPage() {
  const { user, login, logout, tasks } = useStudy()
  
  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [saved, setSaved] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [showCompletedTasks, setShowCompletedTasks] = useState(true)

  // Calculate study statistics based on user's tasks
  const totalCompletedTasks = tasks.filter(t => t.completed).length

  // Calculate current streak (consecutive days of completed tasks from today backwards)
  const calculateStreak = () => {
    const today = new Date()
    let streak = 0
    let currentDate = new Date(today)

    while (true) {
      const dateString = currentDate.toISOString().split("T")[0]
      const tasksOnDate = tasks.filter(t => t.date === dateString && t.completed)
      
      if (tasksOnDate.length === 0) break
      
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    }

    return streak
  }

  // Parse duration string and convert to hours
  const parseDuration = (duration: string): number => {
    const match = duration.match(/(\d+(?:\.\d+)?)\s*(h|m|hour|min)/i)
    if (!match) return 0
    const value = parseFloat(match[1])
    const unit = match[2].toLowerCase()
    return unit === 'h' || unit === 'hour' ? value : value / 60
  }

  // Calculate average daily study time
  const calculateAverageDailyTime = () => {
    if (tasks.length === 0) return "0h"
    
    const completedTasks = tasks.filter(t => t.completed)
    if (completedTasks.length === 0) return "0h"

    const daysWithTasks = new Set(completedTasks.map(t => t.date)).size
    const totalHours = completedTasks.reduce((sum, task) => sum + parseDuration(task.duration), 0)
    
    const avgHours = daysWithTasks > 0 ? (totalHours / daysWithTasks).toFixed(1) : 0
    return `${avgHours}h`
  }

  const currentStreak = calculateStreak()
  const averageTime = calculateAverageDailyTime()

  const handleSaveProfile = () => {
    if (name && email) {
      login(name, email)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
  }

  const handleLogout = () => {
    logout()
    window.location.href = "/login"
  }

  return (
    <div className="flex flex-col gap-8 h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              Profile
            </CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
            {saved && (
              <div className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                Profile updated successfully!
              </div>
            )}
            <Button onClick={handleSaveProfile} className="w-full">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Preferences
            </CardTitle>
            <CardDescription>Customize your experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                <span className="text-sm font-medium">Task Notifications</span>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Moon className="h-4 w-4" />
                <span className="text-sm font-medium">Dark Mode</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  darkMode ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    darkMode ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span className="text-sm font-medium">Show Completed Tasks</span>
              </div>
              <button
                onClick={() => setShowCompletedTasks(!showCompletedTasks)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showCompletedTasks ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showCompletedTasks ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Study Statistics */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Study Statistics</CardTitle>
            <CardDescription>Your learning overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-2xl font-bold">{currentStreak} {currentStreak === 1 ? 'day' : 'days'}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Tasks Done</p>
                <p className="text-2xl font-bold">{totalCompletedTasks}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Average Daily Time</p>
                <p className="text-2xl font-bold">{averageTime}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="md:col-span-2 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-700 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Account Actions
            </CardTitle>
            <CardDescription>Manage your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-700 mb-4">
                Logging out will clear your session. Your data will be saved and you can log back in anytime.
              </p>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-red-200 text-red-700 hover:bg-red-50"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Help & Info */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Help & Information</CardTitle>
            <CardDescription>Learn more about Study Planner</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <h4 className="font-medium mb-1">How to use Tasks</h4>
                <p className="text-sm text-muted-foreground">
                  Create tasks in the Dashboard, assign them to subjects, set duration and time. Mark them complete as you finish them.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-1">Track Progress</h4>
                <p className="text-sm text-muted-foreground">
                  Visit the Progress tab to see your overall completion rate, hours studied, and mastery levels per subject.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-1">Manage Subjects</h4>
                <p className="text-sm text-muted-foreground">
                  Add subjects with topics in the Subjects tab. Mark topics as complete as you master them.
                </p>
              </div>
            </div>
            <Link href="/">
              <Button variant="outline" className="w-full">
                Back to Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
