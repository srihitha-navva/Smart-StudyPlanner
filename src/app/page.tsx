"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, Calendar, Clock, LayoutDashboard, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    name: "AI Schedule Generator",
    description: "Personalized study timelines generated in seconds based on your exam dates and available hours.",
    icon: Sparkles,
  },
  {
    name: "Smart Study Dashboard",
    description: "Get a clear overview of your subjects, progress, and daily tasks in one unified view.",
    icon: LayoutDashboard,
  },
  {
    name: "Progress Tracker",
    description: "Visualize your learning journey with daily streaks, rings, and weekly completion graphs.",
    icon: BookOpen,
  },
  {
    name: "Pomodoro Study Timer",
    description: "Stay focused with built-in, scientifically proven work/break cycle timers.",
    icon: Clock,
  },
]

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_500px_at_50%_200px,#6366f120,transparent)]"></div>
        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between pt-6 px-6 lg:px-12"> {/* Added px-6 lg:px-12 to nav */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight">StudyAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Sign In
            </Link>
            <Button asChild className="rounded-full px-6 shadow-lg shadow-primary/20">
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </nav>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center pt-20 pb-32 text-center">
        {/* Hero Section */}
        <div className="relative z-10 mx-auto mt-24 max-w-4xl text-center px-6 lg:px-12"> {/* Added px-6 lg:px-12 to hero section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6 backdrop-blur-sm"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Introducing AI Schedule Generator v2.0
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl font-extrabold tracking-tight sm:text-7xl mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
          >
            Plan smarter.<br />Study better.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed"
          >
            The intelligent platform that organizes your subjects, generates AI-powered schedules, and tracks your progress using spaced repetition.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="rounded-full px-8 h-14 text-base shadow-xl shadow-primary/25 w-full sm:w-auto">
              <Link href="/signup" className="flex items-center">
                Start for free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-14 text-base w-full sm:w-auto bg-background/50 backdrop-blur-sm">
              <Link href="/dashboard" className="flex items-center">
                View Demo Dashboard
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Features grid */}
        <div id="features" className="mx-auto mt-32 max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to excel</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A beautifully designed suite of tools to supercharge your study sessions.
            </p>
          </div>
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col items-start gap-4 rounded-3xl border bg-card/50 p-8 glass-card"
              >
                <div className="rounded-2xl border bg-background p-3 shadow-sm transition-transform group-hover:scale-110">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{feature.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
