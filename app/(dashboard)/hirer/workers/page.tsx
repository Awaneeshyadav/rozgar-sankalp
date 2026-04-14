"use client"

import { useState, useEffect } from "react"
import { useUser } from "@clerk/nextjs"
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
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"
import {
  User,
  MapPin,
  IndianRupee,
  Clock,
  Search,
  Filter,
  Loader2,
  ArrowLeft,
  Star,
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

interface Worker {
  id: string
  name: string
  phone: string
  profession: string
  city: string
  state: string
  hourlyRate: string
  experience: number
  bio: string
}

function HirerWorkersContent() {
  const { t, language } = useLanguage()
  const { user, isLoaded } = useUser()

  const [workers, setWorkers] = useState<Worker[]>([])
  const [filteredWorkers, setFilteredWorkers] = useState<Worker[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [professionFilter, setProfessionFilter] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (isLoaded && user) {
      fetchWorkers()
    }
  }, [isLoaded, user])

  useEffect(() => {
    let result = workers

    if (searchQuery) {
      result = result.filter(
        (worker) =>
          worker.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          worker.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          worker.profession?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (professionFilter) {
      result = result.filter((worker) => worker.profession === professionFilter)
    }

    setFilteredWorkers(result)
  }, [workers, searchQuery, professionFilter])

  const fetchWorkers = async () => {
    try {
      const response = await fetch("/api/users?role=worker")
      if (response.ok) {
        const data = await response.json()
        setWorkers(data)
        setFilteredWorkers(data)
      }
    } catch (error) {
      console.error("Error fetching workers:", error)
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
            <Link href="/hirer">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <span className="text-lg font-bold">रोज़गार संकल्प</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="mb-6">
          <h1 className="mb-2 text-2xl font-bold">
            {t("मजदूर खोजें", "Find Workers")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {t(
              "अपने क्षेत्र में कुशल मजदूर खोजें",
              "Find skilled workers in your area"
            )}
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder={t("मजदूर खोजें...", "Search for workers...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-orange-200 pl-10 dark:border-slate-700"
            />
          </div>

          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="border-orange-200 hover:bg-orange-50 dark:border-slate-700"
          >

          </Button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("पेशा चुनें", "Select Profession")}</Label>
                <Select
                  value={professionFilter}
                  onValueChange={setProfessionFilter}
                >
                  <SelectTrigger className="border-orange-200 dark:border-slate-700">
                    <SelectValue
                      placeholder={t("सभी पेशे", "All Professions")}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">{t("सभी पेशे", "All")}</SelectItem>
                    {Object.entries(professionLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
          </div>
        ) : filteredWorkers.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <User className="mb-4 h-12 w-12 text-slate-300" />
              <h3 className="mb-2 text-lg font-semibold">
                {t("कोई मजदूर नहीं मिला", "No Workers Found")}
              </h3>
              <p className="text-center text-slate-500">
                {t(
                  "अपने क्षेत्र में कोई मजदूर उपलब्ध नहीं है।",
                  "No workers available in your area right now."
                )}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorkers.map((worker, index) => (
              <motion.div
                key={worker.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                          <User className="h-6 w-6 text-orange-500" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {worker.name || t("अज्ञात", "Unknown")}
                          </CardTitle>
                          <CardDescription>
                            {professionLabels[worker.profession]?.[language] ||
                              worker.profession ||
                              t("पेशेवर", "Professional")}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3 flex flex-wrap gap-3 text-sm">
                      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                        <MapPin className="h-4 w-4" />
                        {worker.city || t("शहर", "City")}, {worker.state || ""}
                      </div>
                      {worker.hourlyRate && (
                        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                          <IndianRupee className="h-4 w-4" />
                          {worker.hourlyRate}/hr
                        </div>
                      )}
                      {worker.experience && (
                        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                          <Clock className="h-4 w-4" />
                          {worker.experience} {t("साल", "years")}
                        </div>
                      )}
                    </div>

                    {worker.bio && (
                      <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">
                        {worker.bio.length > 100
                          ? worker.bio.substring(0, 100) + "..."
                          : worker.bio}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      {worker.phone && (
                        <a href={`tel:${worker.phone}`}>
                          <Button variant="outline" size="sm">
                            <MapPin className="mr-2 h-4 w-4" />
                            {t("संपर्क करें", "Contact")}
                          </Button>
                        </a>
                      )}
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

export default function HirerWorkersPage() {
  return (
    <LanguageProvider>
      <HirerWorkersContent />
    </LanguageProvider>
  )
}
