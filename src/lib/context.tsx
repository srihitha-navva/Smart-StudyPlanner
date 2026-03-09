"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { v4 as uuidv4 } from "uuid"

export type Difficulty = "Easy" | "Medium" | "Hard"

export interface Topic {
  id: string
  name: string
  completed: boolean
}

export interface Subject {
  id: string
  name: string
  difficulty: Difficulty
  examDate: string
  topics: number
  completed: number
  color: string
  topicsList: Topic[]
}

export interface Task {
  id: string
  subjectId: string
  title: string
  type: string
  duration: string
  time: string
  completed: boolean
  date: string
}

export interface User {
  name: string
  email: string
}

interface StudyContextType {
  user: User | null
  login: (name: string, email: string) => void
  logout: () => void
  subjects: Subject[]
  tasks: Task[]
  addSubject: (subject: Omit<Subject, "id" | "completed" | "topicsList">) => void
  deleteSubject: (id: string) => void
  editSubject: (id: string, updates: Partial<Subject>) => void
  addTask: (task: Omit<Task, "id" | "completed">) => void
  toggleTaskCompletion: (id: string) => void
  deleteTask: (id: string) => void
  editTask: (id: string, updates: Partial<Task>) => void
  getTodayTasks: () => Task[]
  getSubjectById: (id: string) => Subject | undefined
}

const StudyContext = createContext<StudyContextType | undefined>(undefined)

const DEFAULT_COLORS = [
  "bg-blue-500",
  "bg-indigo-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-red-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-cyan-500",
]

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load user initially
  useEffect(() => {
    const savedUser = localStorage.getItem("study-user")
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        setUser(parsedUser)
      } catch (e) {
        console.error("Failed to parse user from local storage")
      }
    }
    setIsLoaded(true)
  }, [])

  // Load subjects and tasks when user changes
  useEffect(() => {
    if (!isLoaded) return

    if (user) {
      const savedSubjects = localStorage.getItem(`study-subjects-${user.email}`)
      const savedTasks = localStorage.getItem(`study-tasks-${user.email}`)
      
      if (savedSubjects) {
        setSubjects(JSON.parse(savedSubjects))
      } else {
        setSubjects([]) // Reset if new user has no data
      }

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks))
      } else {
        setTasks([]) // Reset if new user has no data
      }
    } else {
      // Clear state when no user is logged in
      setSubjects([])
      setTasks([])
    }
  }, [user, isLoaded])

  // Save subjects and tasks to local storage whenever they change
  useEffect(() => {
    if (isLoaded && user) {
      localStorage.setItem(`study-subjects-${user.email}`, JSON.stringify(subjects))
      localStorage.setItem(`study-tasks-${user.email}`, JSON.stringify(tasks))
    }
  }, [subjects, tasks, user, isLoaded])

  const login = (name: string, email: string) => {
    const newUser = { name, email }
    setUser(newUser)
    localStorage.setItem("study-user", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("study-user")
    // Note: We DO NOT remove the user's data from localStorage here, 
    // so it persists for when they log back in.
  }

  const addSubject = (subjectData: Omit<Subject, "id" | "completed" | "topicsList">) => {
    const defaultColor = DEFAULT_COLORS[subjects.length % DEFAULT_COLORS.length]
    
    // Auto-generate topic list based on number of topics
    const generatedTopics: Topic[] = Array.from({ length: subjectData.topics }).map((_, i) => ({
      id: uuidv4(),
      name: `Topic ${i + 1}`,
      completed: false
    }))
    
    const newSubject: Subject = {
      ...subjectData,
      id: uuidv4(),
      completed: 0,
      color: subjectData.color || defaultColor,
      topicsList: generatedTopics
    }
    setSubjects([...subjects, newSubject])
  }

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter((s) => s.id !== id))
    setTasks(tasks.filter((t) => t.subjectId !== id))
  }

  const editSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        // If topics count changed but we already have topics, we might need to adjust the topicsList
        let newTopicsList = s.topicsList || []
        
        if (updates.topics !== undefined && updates.topics !== s.topics) {
           if (updates.topics > s.topicsList.length) {
              // Add new blank topics
              const topicsToAdd = updates.topics - s.topicsList.length
              const additionalTopics = Array.from({ length: topicsToAdd }).map((_, i) => ({
                id: uuidv4(),
                name: `Topic ${s.topicsList.length + i + 1}`,
                completed: false
              }))
              newTopicsList = [...s.topicsList, ...additionalTopics]
           } else if (updates.topics < s.topicsList.length) {
              // Truncate topics
              newTopicsList = s.topicsList.slice(0, updates.topics)
           }
        }

        // If topicsList itself is updated (e.g. from the Topic Modal)
        if (updates.topicsList) {
           newTopicsList = updates.topicsList
        }

        // Recalculate completed count from topics list if it exists
        const completedCount = newTopicsList.filter(t => t.completed).length

        return { ...s, ...updates, topicsList: newTopicsList, completed: completedCount }
      }
      return s
    }))
  }

  const addTask = (taskData: Omit<Task, "id" | "completed">) => {
    const newTask: Task = {
      ...taskData,
      id: uuidv4(),
      completed: false
    }
    setTasks([...tasks, newTask].sort((a, b) => a.time.localeCompare(b.time)))
  }

  const toggleTaskCompletion = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const editTask = (id: string, updates: Partial<Task>) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ).sort((a, b) => a.time.localeCompare(b.time))
    )
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const getTodayTasks = () => {
    const today = new Date().toISOString().split("T")[0]
    return tasks.filter((t) => t.date === today)
  }

  const getSubjectById = (id: string) => {
    return subjects.find((s) => s.id === id)
  }

  if (!isLoaded) return null // Prevent hydration mismatch

  return (
    <StudyContext.Provider
      value={{
        user,
        login,
        logout,
        subjects,
        tasks,
        addSubject,
        deleteSubject,
        editSubject,
        addTask,
        toggleTaskCompletion,
        deleteTask,
        editTask,
        getTodayTasks,
        getSubjectById,
      }}
    >
      {children}
    </StudyContext.Provider>
  )
}

export function useStudy() {
  const context = useContext(StudyContext)
  if (context === undefined) {
    throw new Error("useStudy must be used within a StudyProvider")
  }
  return context
}

