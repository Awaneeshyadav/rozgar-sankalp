"use client"

import { useState, useEffect, useCallback } from "react"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"
import {
  Briefcase,
  MapPin,
  IndianRupee,
  Users,
  Plus,
  Loader2,
  Menu,
  X,
  User,
  CheckCircle2,
  Clock,
  UserCheck,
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

interface PostedJob {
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
  applicationsCount: number
}

function HirerDashboardContent() {
  const { t, language, toggleLanguage } = useLanguage()
  const { user, isLoaded } = useUser()
  const router = useRouter()

  const [postedJobs, setPostedJobs] = useState<PostedJob[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userData, setUserData] = useState<{
    id: string
    name: string
    companyName: string
    city: string
  } | null>(null)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [isPostingJob, setIsPostingJob] = useState(false)
  const [showPostJobDialog, setShowPostJobDialog] = useState(false)
  const [selectedJob, setSelectedJob] = useState<PostedJob | null>(null)
  const [showApplicantsDialog, setShowApplicantsDialog] = useState(false)
  const [applicants, setApplicants] = useState<any[]>([])
  const [isLoadingApplicants, setIsLoadingApplicants] = useState(false)
  const [deletingJob, setDeletingJob] = useState<string | null>(null)
  const [updatingJob, setUpdatingJob] = useState<string | null>(null)

  // Form state
  const [jobTitle, setJobTitle] = useState("")
  const [jobDescription, setJobDescription] = useState("")
  const [jobProfession, setJobProfession] = useState("")
  const [jobBudget, setJobBudget] = useState("")
  const [jobBudgetType, setJobBudgetType] = useState("fixed")
  const [jobDuration, setJobDuration] = useState("")
  const [jobWorkersNeeded, setJobWorkersNeeded] = useState("1")

  useEffect(() => {
    if (isLoaded && user) {
      fetchUserData()
      fetchPostedJobs()
    }
  }, [isLoaded, user])

  const fetchUserData = async () => {
    try {
      const response = await fetch(`/api/users/${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        console.log("Hirer user data:", data)
        setUserData(data)
      } else {
        console.error("Failed to fetch user data:", response.status)
      }
    } catch (error) {
      console.error("Error fetching user data:", error)
    }
  }

  const fetchPostedJobs = async () => {
    try {
      const response = await fetch(`/api/hirer/jobs?hirerId=${user?.id}`)
      console.log("Jobs response:", response.status)
      if (response.ok) {
        const data = await response.json()
        console.log("Posted jobs:", data)
        setPostedJobs(data)
      }
    } catch (error) {
      console.error("Error fetching jobs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const postJob = async () => {
    if (!jobTitle || !jobDescription || !jobProfession) return
    if (!userData?.id) {
      console.error("User ID not available")
      return
    }

    setIsPostingJob(true)

    try {
      console.log("Posting job with hirerId:", userData.id)
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hirerId: userData.id,
          title: jobTitle,
          description: jobDescription,
          profession: jobProfession,
          latitude: "28.6139",
          longitude: "77.2090",
          city: userData?.city || "Delhi",
          state: "Delhi",
          budget: jobBudget,
          budgetType: jobBudgetType,
          duration: jobDuration,
          workersNeeded: parseInt(jobWorkersNeeded),
        }),
      })

      console.log("Post job response:", response.status)
      const data = await response.json()
      console.log("Post job data:", data)

      if (response.ok) {
        setShowPostJobDialog(false)
        resetForm()
        fetchPostedJobs()
      }
    } catch (error) {
      console.error("Error posting job:", error)
    } finally {
      setIsPostingJob(false)
    }
  }

  const resetForm = () => {
    setJobTitle("")
    setJobDescription("")
    setJobProfession("")
    setJobBudget("")
    setJobBudgetType("fixed")
    setJobDuration("")
    setJobWorkersNeeded("1")
  }

  const fetchApplicants = async (jobId: string) => {
    setIsLoadingApplicants(true)
    setSelectedJob(postedJobs.find((j) => j.id === jobId) || null)
    setShowApplicantsDialog(true)
    try {
      const response = await fetch(`/api/jobs/${jobId}/applicants`)
      if (response.ok) {
        const data = await response.json()
        setApplicants(data)
      }
    } catch (error) {
      console.error("Error fetching applicants:", error)
    } finally {
      setIsLoadingApplicants(false)
    }
  }

  const updateJobStatus = async (jobId: string, status: string) => {
    setUpdatingJob(jobId)
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })
      if (response.ok) {
        fetchPostedJobs()
      }
    } catch (error) {
      console.error("Error updating job:", error)
    } finally {
      setUpdatingJob(null)
    }
  }

  const deleteJob = async (jobId: string) => {
    setDeletingJob(jobId)
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: "DELETE",
      })
      if (response.ok) {
        fetchPostedJobs()
      }
    } catch (error) {
      console.error("Error deleting job:", error)
    } finally {
      setDeletingJob(null)
    }
  }

  const acceptApplicant = async (applicationId: string) => {
    try {
      const response = await fetch(`/api/jobs/${selectedJob?.id}/applicants`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, status: "accepted" }),
      })
      if (response.ok) {
        fetchApplicants(selectedJob?.id || "")
      }
    } catch (error) {
      console.error("Error accepting applicant:", error)
    }
  }

  const rejectApplicant = async (applicationId: string) => {
    try {
      const response = await fetch(`/api/jobs/${selectedJob?.id}/applicants`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId, status: "rejected" }),
      })
      if (response.ok) {
        fetchApplicants(selectedJob?.id || "")
      }
    } catch (error) {
      console.error("Error rejecting applicant:", error)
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
            <div className="mb-6 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-4 text-white">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <User className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">
                {userData?.name || user?.fullName}
              </h3>
              <p className="text-sm text-white/80">
                {userData?.companyName || t("कंपनी", "Company")}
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
                  {t("मेरे काम", "My Jobs")}
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  {t(
                    "पोस्ट किए गए काम प्रबंधित करें",
                    "Manage your posted jobs"
                  )}
                </p>
              </div>

              <Dialog
                open={showPostJobDialog}
                onOpenChange={setShowPostJobDialog}
              >
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                    <Plus className="mr-2 h-4 w-4" />
                    {t("नया काम पोस्ट करें", "Post New Job")}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>
                      {t("नया काम पोस्ट करें", "Post New Job")}
                    </DialogTitle>
                    <DialogDescription>
                      {t(
                        "अपनी ज़रूरत का काम बताएं",
                        "Describe the work you need"
                      )}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">
                        {t("काम का शीर्षक", "Job Title")}
                      </Label>
                      <Input
                        id="jobTitle"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder={t(
                          "जैसे: मचान कार्य के लिए मजदूर चाहिए",
                          "e.g., Need workers for scaffolding"
                        )}
                        className="border-orange-200 dark:border-slate-700"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobDescription">
                        {t("काम का विवरण", "Job Description")}
                      </Label>
                      <Textarea
                        id="jobDescription"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder={t(
                          "काम के बारे में विस्तार से बताएं...",
                          "Describe the work in detail..."
                        )}
                        rows={4}
                        className="border-orange-200 dark:border-slate-700"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>{t("पेशा चुनें", "Select Profession")}</Label>
                        <Select
                          value={jobProfession}
                          onValueChange={setJobProfession}
                        >
                          <SelectTrigger className="border-orange-200 dark:border-slate-700">
                            <SelectValue
                              placeholder={t("पेशा चुनें", "Select profession")}
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(professionLabels).map(
                              ([key, label]) => (
                                <SelectItem key={key} value={key}>
                                  {label[language]}
                                </SelectItem>
                              )
                            )}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="jobBudget">
                          {t("बजट (₹)", "Budget (₹)")}
                        </Label>
                        <Input
                          id="jobBudget"
                          type="number"
                          value={jobBudget}
                          onChange={(e) => setJobBudget(e.target.value)}
                          placeholder={t("5000", "5000")}
                          className="border-orange-200 dark:border-slate-700"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>{t("बजट प्रकार", "Budget Type")}</Label>
                        <Select
                          value={jobBudgetType}
                          onValueChange={setJobBudgetType}
                        >
                          <SelectTrigger className="border-orange-200 dark:border-slate-700">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fixed">
                              {t("तय", "Fixed")}
                            </SelectItem>
                            <SelectItem value="hourly">
                              {t("प्रति घंटा", "Per Hour")}
                            </SelectItem>
                            <SelectItem value="negotiable">
                              {t("मोलभाव योग्य", "Negotiable")}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="jobWorkers">
                          {t("मजदूरों की संख्या", "Number of Workers")}
                        </Label>
                        <Input
                          id="jobWorkers"
                          type="number"
                          value={jobWorkersNeeded}
                          onChange={(e) => setJobWorkersNeeded(e.target.value)}
                          min="1"
                          className="border-orange-200 dark:border-slate-700"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jobDuration">
                        {t("अवधि", "Duration")}
                      </Label>
                      <Input
                        id="jobDuration"
                        value={jobDuration}
                        onChange={(e) => setJobDuration(e.target.value)}
                        placeholder={t(
                          "1 दिन, 1 सप्ताह, आदि",
                          "1 day, 1 week, etc."
                        )}
                        className="border-orange-200 dark:border-slate-700"
                      />
                    </div>

                    <Button
                      onClick={postJob}
                      disabled={isPostingJob || !jobTitle || !jobProfession}
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                    >
                      {isPostingJob ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          {t("पोस्ट हो रहा है...", "Posting...")}
                        </>
                      ) : (
                        t("काम पोस्ट करें", "Post Job")
                      )}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              </div>
            ) : postedJobs.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Briefcase className="mb-4 h-12 w-12 text-slate-300" />
                  <h3 className="mb-2 text-lg font-semibold">
                    {t("कोई काम नहीं पोस्ट किया", "No Jobs Posted")}
                  </h3>
                  <p className="mb-4 text-center text-slate-500">
                    {t(
                      "अपना पहला काम पोस्ट करें और मजदूर खोजें।",
                      "Post your first job and find workers."
                    )}
                  </p>
                  <Button
                    onClick={() => setShowPostJobDialog(true)}
                    className="bg-gradient-to-r from-orange-500 to-orange-600"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    {t("नया काम पोस्ट करें", "Post New Job")}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {postedJobs.map((job, index) => (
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
                          <div className="flex flex-col items-end gap-2">
                            <Badge
                              variant="outline"
                              className={
                                job.status === "open"
                                  ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                                  : job.status === "in_progress"
                                    ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
                                    : "bg-slate-100 text-slate-700 dark:bg-slate-800"
                              }
                            >
                              {job.status === "open" && (
                                <Clock className="mr-1 h-3 w-3" />
                              )}
                              {job.status === "in_progress" && (
                                <UserCheck className="mr-1 h-3 w-3" />
                              )}
                              {job.status === "open"
                                ? t("खुला", "Open")
                                : job.status === "in_progress"
                                  ? t("प्रगति में", "In Progress")
                                  : job.status}
                            </Badge>
                            {job.applicationsCount > 0 && (
                              <Button
                                size="sm"
                                className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                                onClick={() => fetchApplicants(job.id)}
                              >
                                <Users className="mr-2 h-4 w-4" />
                                {job.applicationsCount}{" "}
                                {t("आवेदक", "Applicants")}
                              </Button>
                            )}
                          </div>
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
                            <Users className="h-4 w-4" />
                            {job.workersNeeded} {t("मजदूर", "workers")}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-500">
                            {new Date(job.createdAt).toLocaleDateString()}
                          </span>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => fetchApplicants(job.id)}
                            >
                              {t("आवेदन देखें", "View Applications")}
                            </Button>

                            {job.status === "open" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  updateJobStatus(job.id, "in_progress")
                                }
                                disabled={updatingJob === job.id}
                              >
                                {t("शुरू करें", "Start")}
                              </Button>
                            )}

                            {job.status === "in_progress" && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  updateJobStatus(job.id, "completed")
                                }
                                disabled={updatingJob === job.id}
                              >
                                {t("पूरा करें", "Complete")}
                              </Button>
                            )}

                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => deleteJob(job.id)}
                              disabled={deletingJob === job.id}
                            >
                              {t("हटाएं", "Delete")}
                            </Button>
                          </div>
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

      <Dialog
        open={showApplicantsDialog}
        onOpenChange={setShowApplicantsDialog}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {selectedJob?.title || t("आवेदक", "Applicants")}
            </DialogTitle>
            <DialogDescription>
              {t("आवेदकों की सूची", "List of applicants for this job")}
            </DialogDescription>
          </DialogHeader>

          {isLoadingApplicants ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
            </div>
          ) : applicants.length === 0 ? (
            <p className="py-8 text-center text-slate-500">
              {t("कोई आवेदन नहीं", "No applications yet")}
            </p>
          ) : (
            <div className="max-h-[70vh] space-y-4 overflow-y-auto">
              {applicants.map((app) => (
                <Card
                  key={app.id}
                  className="border-2 border-orange-100 p-6 dark:border-slate-700"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600">
                        <User className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">
                          {app.workerName || t("अज्ञात", "Unknown")}
                        </h4>
                        <p className="text-lg font-medium text-orange-600">
                          {professionLabels[app.workerProfession]?.[language] ||
                            app.workerProfession}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-4 text-base text-slate-600">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {app.workerCity}, {app.workerState}
                          </div>
                          {app.workerExperience && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {app.workerExperience} {t("साल", "years")}
                            </div>
                          )}
                          {app.workerHourlyRate && (
                            <div className="flex items-center gap-1 font-semibold text-green-600">
                              <IndianRupee className="h-4 w-4" />
                              {app.workerHourlyRate}/hr
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {app.status === "pending" && (
                        <div className="flex gap-2">
                          <Button
                            className="bg-green-500 hover:bg-green-600"
                            onClick={() => acceptApplicant(app.id)}
                          >
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            {t("स्वीकार करें", "Accept")}
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => rejectApplicant(app.id)}
                          >
                            {t("अस्वीकार करें", "Reject")}
                          </Button>
                        </div>
                      )}
                      {app.status === "accepted" && (
                        <span className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-lg font-bold text-green-700">
                          <CheckCircle2 className="h-5 w-5" />
                          {t("स्वीकृत", "Accepted")}
                        </span>
                      )}
                      {app.status === "rejected" && (
                        <span className="flex items-center gap-2 rounded-full bg-red-100 px-4 py-2 text-lg font-bold text-red-700">
                          ✗ {t("अस्वीकृत", "Rejected")}
                        </span>
                      )}
                    </div>
                  </div>

                  {app.workerPhone && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-orange-50 p-3 dark:bg-orange-900/20">
                      <span className="font-semibold">
                        {t("फोन नंबर:", "Phone:")}
                      </span>
                      <a
                        href={`tel:${app.workerPhone}`}
                        className="text-lg font-bold text-orange-700 hover:underline"
                      >
                        {app.workerPhone}
                      </a>
                    </div>
                  )}

                  {app.workerBio && (
                    <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
                      <p className="text-sm font-medium text-slate-500">
                        {t("परिचय:", "About:")}
                      </p>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">
                        {app.workerBio}
                      </p>
                    </div>
                  )}
                  {app.message && (
                    <div className="mt-3 rounded-lg bg-purple-50 p-3 dark:bg-purple-900/20">
                      <p className="text-sm font-medium text-slate-500">
                        {t("संदेश:", "Message:")}
                      </p>
                      <p className="mt-1 text-slate-700 italic dark:text-slate-300">
                        "{app.message}"
                      </p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function HirerDashboardPage() {
  return (
    <LanguageProvider>
      <HirerDashboardContent />
    </LanguageProvider>
  )
}
