"use client"

import { useState, useEffect } from "react"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"
import {
  Briefcase,
  MapPin,
  IndianRupee,
  Clock,
  User,
  Search,
  Star,
  CheckCircle2,
  Loader2,
  Menu,
  X,
} from "lucide-react"
import Link from "next/link"

const professionLabels: Record<string, { hi: string; en: string }> = {
  scaffolding: { hi: "मचान कार्य", en: "Scaffolding" },
  carpenter: { hi: "बढ़ई", en: "Carpenter" },
  plumber: { hi: "प्लंबर", en: "Plumber" },
  electrician: { hi: "इलेक्ट्रीशियन", en: "Electrician" },
  mason: { hi: "राजमिस्त्री", en: "Mason" },
  painter: { hi: "पेंटर", en: "Painter" },
  cleaner: { hi: "सफाई कार्य", en: "Cleaner" },
  driver: { hi: "ड्राइवर", en: "Driver" },
  cook: { hi: "रसोइया", en: "Cook" },
  gardener: { hi: "माली", en: "Gardener" },
  welder: { hi: "वेल्डर", en: "Welder" },
  mechanic: { hi: "मैकेनिक", en: "Mechanic" },
  tailor: { hi: "दर्जी", en: "Tailor" },
  fitter: { hi: "फिटर", en: "Fitter" },
  other: { hi: "अन्य", en: "Other" },
}

interface Job {
  id: string
  title: string
  description: string
  profession: string
  city: string
  state: string
  budget: string
  budgetType: string
  duration: string
  workersNeeded: number
  status: string
  createdAt: string
  hirerName: string
  distance?: number
  applied?: boolean
}

function WorkerDashboardContent() {
  const { t, language, toggleLanguage } = useLanguage()
  const { user, isLoaded } = useUser()
  const router = useRouter()

  const [jobs, setJobs] = useState<Job[]>([])
  const [appliedJobs, setAppliedJobs] = useState<Job[]>([])
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userData, setUserData] = useState<{
    id: string
    name: string
    profession: string
    city: string
    hourlyRate: string
  } | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [professionFilter, setProfessionFilter] = useState("")
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [applyingJob, setApplyingJob] = useState<string | null>(null)
  const [showAppliedJobs, setShowAppliedJobs] = useState(false)
  const [applicationMessage, setApplicationMessage] = useState("")
  const [applicationSuccess, setApplicationSuccess] = useState<string | null>(
    null
  )

  useEffect(() => {
    if (isLoaded && user) {
      fetchUserData()
    }
  }, [isLoaded, user])

  useEffect(() => {
    if (isLoaded && user && userData?.id) {
      fetchJobs()
    }
  }, [isLoaded, user, userData])

  useEffect(() => {
    let result = showAppliedJobs ? appliedJobs : jobs

    if (searchQuery) {
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (professionFilter) {
      result = result.filter((job) => job.profession === professionFilter)
    }

    setFilteredJobs(result)
  }, [jobs, appliedJobs, searchQuery, professionFilter, showAppliedJobs])

  const fetchUserData = async () => {
    try {
      const response = await fetch(`/api/users/${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setUserData(data)
      }
    } catch (error) {
      console.error("Error fetching user data:", error)
    }
  }

  const fetchJobs = async () => {
    try {
      const response = await fetch("/api/jobs")
      if (response.ok) {
        const data = await response.json()

        if (userData?.id) {
          const appsRes = await fetch(
            `/api/applications?workerId=${userData.id}`
          )
          const appsData = await appsRes.json()
          const appliedJobIds = new Set(appsData.map((app: any) => app.jobId))

          const jobsWithApplied = data.map((job: Job) => ({
            ...job,
            applied: appliedJobIds.has(job.id),
          }))

          const applied = jobsWithApplied.filter((j: Job) => j.applied)
          const available = jobsWithApplied.filter((j: Job) => !j.applied)

          setJobs(available)
          setAppliedJobs(applied)
          setFilteredJobs(available)
        } else {
          setJobs(data)
          setFilteredJobs(data)
        }
      }
    } catch (error) {
      console.error("Error fetching jobs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const applyForJob = async (jobId: string) => {
    if (!userData?.id) return

    setApplyingJob(jobId)
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          workerId: userData.id,
          message: applicationMessage,
        }),
      })

      if (response.ok) {
        setApplicationSuccess(jobId)
        setTimeout(() => setApplicationSuccess(null), 3000)
        fetchJobs()
      }
    } catch (error) {
      console.error("Error applying for job:", error)
    } finally {
      setApplyingJob(null)
    }
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden"
            >
              {showMobileMenu ? <X /> : <Menu />}
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="hidden text-lg font-bold sm:block">
                रोज़गार संकल्प
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5 text-sm font-medium text-orange-700 transition-all hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400"
            >
              {language === "hi" ? "🇮🇳" : "🇺🇸"}
              <span className="hidden sm:inline">
                {language === "hi" ? "हिंदी" : "English"}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-4">
          <aside
            className={`${
              showMobileMenu ? "block" : "hidden"
            } absolute top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-white p-4 shadow-lg md:static md:block md:h-auto md:w-auto md:shadow-none dark:bg-slate-800`}
          >
            <div className="mb-6 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 p-4 text-white">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <User className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">
                {userData?.name || user?.fullName}
              </h3>
              <p className="text-sm text-white/80">
                {userData?.profession
                  ? professionLabels[userData.profession]?.[language] ||
                    userData.profession
                  : t("पेशेवर", "Professional")}
              </p>
              <div className="mt-2 flex items-center gap-1 text-sm">
                <MapPin className="h-3 w-3" />
                {userData?.city || t("शहर", "City")}
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="mb-2 text-2xl font-bold">
                  {showAppliedJobs
                    ? t("मेरे आवेदन", "My Applications")
                    : t("उपलब्ध काम", "Available Work")}
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  {showAppliedJobs
                    ? t("आपके आवेदन देखें", "View your applications")
                    : t("अपने पास मिले काम खोजें", "Find work near you")}
                </p>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  setShowAppliedJobs(!showAppliedJobs)
                  setFilteredJobs(!showAppliedJobs ? appliedJobs : jobs)
                }}
                className="border-orange-200"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                {showAppliedJobs
                  ? t("सभी काम", "All Jobs")
                  : t("मेरे आवेदन", "My Applications")}
              </Button>
            </div>

            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder={t("काम खोजें...", "Search for work...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-orange-200 pl-10 dark:border-slate-700"
                />
              </div>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Briefcase className="mb-4 h-12 w-12 text-slate-300" />
                  <h3 className="mb-2 text-lg font-semibold">
                    {t("कोई काम नहीं मिला", "No Jobs Found")}
                  </h3>
                  <p className="text-center text-slate-500">
                    {showAppliedJobs
                      ? t(
                          "आपने अभी तक किसी काम के लिए आवेदन नहीं किया है।",
                          "You haven't applied to any jobs yet."
                        )
                      : t(
                          "अभी आपके क्षेत्र में कोई काम उपलब्ध नहीं है।",
                          "No jobs available in your area right now."
                        )}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="transition-all hover:shadow-lg">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">
                              {job.title}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              {professionLabels[job.profession]?.[language] ||
                                job.profession}
                            </CardDescription>
                          </div>
                          <Badge
                            variant="outline"
                            className="bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                          >
                            {job.status === "open"
                              ? t("खुला", "Open")
                              : job.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                          {job.description}
                        </p>

                        <div className="mb-4 flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                            <MapPin className="h-4 w-4" />
                            {job.city}, {job.state}
                          </div>
                          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                            <IndianRupee className="h-4 w-4" />
                            {job.budget || t("दर तय करें", "Negotiable")}
                            {job.budgetType && ` / ${job.budgetType}`}
                          </div>
                          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                            <Clock className="h-4 w-4" />
                            {job.duration || t("अनुसार", "As per")}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
                              <Star className="h-4 w-4 text-orange-500" />
                            </div>
                            <span className="text-sm text-slate-600 dark:text-slate-400">
                              {job.hirerName}
                            </span>
                          </div>

                          {applicationSuccess === job.id ? (
                            <Button disabled className="bg-green-500">
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              {t("आवेदित!", "Applied!")}
                            </Button>
                          ) : showAppliedJobs ? (
                            <Button disabled variant="outline">
                              {t("आवेदित", "Applied")}
                            </Button>
                          ) : (
                            <Button
                              onClick={() => applyForJob(job.id)}
                              disabled={applyingJob === job.id || job.applied}
                              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                            >
                              {applyingJob === job.id ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              ) : job.applied ? (
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                              ) : null}
                              {job.applied
                                ? t("पहले से आवेदित", "Already Applied")
                                : t("आवेदन करें", "Apply")}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default function WorkerDashboardPage() {
  return (
    <LanguageProvider>
      <WorkerDashboardContent />
    </LanguageProvider>
  )
}
