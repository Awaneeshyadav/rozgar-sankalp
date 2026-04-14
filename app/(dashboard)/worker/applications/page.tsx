"use client"

import { useState, useEffect } from "react"
import { useUser } from "@clerk/nextjs"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"
import {
  Briefcase,
  MapPin,
  IndianRupee,
  Clock,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  XCircle,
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

interface Application {
  id: string
  jobId: string
  status: string
  proposedRate: string
  message: string
  createdAt: string
  job: {
    id: string
    title: string
    description: string
    profession: string
    city: string
    state: string
    budget: string
    budgetType: string
    duration: string
    hirerName: string
  }
}

function WorkerApplicationsContent() {
  const { t, language } = useLanguage()
  const { user, isLoaded } = useUser()

  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isLoaded && user) {
      fetchApplications()
    }
  }, [isLoaded, user])

  const fetchApplications = async () => {
    try {
      const response = await fetch(`/api/applications?workerId=${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setApplications(data)
      }
    } catch (error) {
      console.error("Error fetching applications:", error)
    } finally {
      setIsLoading(false)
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
            <Link href="/worker">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <span className="text-lg font-bold">रोज़गार संकल्प</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="mb-6">
          <h1 className="mb-2 text-2xl font-bold">
            {t("मेरे आवेदन", "My Applications")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {t("आपके आवेदनों की स्थिति देखें", "Track your job applications")}
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
          </div>
        ) : applications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Briefcase className="mb-4 h-12 w-12 text-slate-300" />
              <h3 className="mb-2 text-lg font-semibold">
                {t("कोई आवेदन नहीं", "No Applications")}
              </h3>
              <p className="text-center text-slate-500">
                {t(
                  "आपने अभी तक किसी काम के लिए आवेदन नहीं किया है।",
                  "You haven't applied to any jobs yet."
                )}
              </p>
              <Link href="/worker">
                <Button className="mt-4 bg-gradient-to-r from-orange-500 to-orange-600">
                  {t("काम खोजें", "Find Work")}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {applications.map((app, index) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          {app.job.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {professionLabels[app.job.profession]?.[language] ||
                            app.job.profession}
                        </CardDescription>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          app.status === "pending"
                            ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20"
                            : app.status === "accepted"
                              ? "bg-green-50 text-green-700 dark:bg-green-900/20"
                              : "bg-red-50 text-red-700 dark:bg-red-900/20"
                        }
                      >
                        {app.status === "pending" && (
                          <Clock className="mr-1 h-3 w-3" />
                        )}
                        {app.status === "accepted" && (
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                        )}
                        {app.status === "rejected" && (
                          <XCircle className="mr-1 h-3 w-3" />
                        )}
                        {app.status === "pending"
                          ? t("लंबित", "Pending")
                          : app.status === "accepted"
                            ? t("स्वीकृत", "Accepted")
                            : t("अस्वीकृत", "Rejected")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                      {app.job.description}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <MapPin className="h-4 w-4" />
                        {app.job.city}, {app.job.state}
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <IndianRupee className="h-4 w-4" />
                        {app.job.budget || t("मोलभाव योग्य", "Negotiable")}
                      </div>
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <Clock className="h-4 w-4" />
                        {app.job.duration || t("अनुसार", "As per")}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span>
                        {t("आवेदन किया", "Applied on")}:{" "}
                        {new Date(app.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function WorkerApplicationsPage() {
  return (
    <LanguageProvider>
      <WorkerApplicationsContent />
    </LanguageProvider>
  )
}
