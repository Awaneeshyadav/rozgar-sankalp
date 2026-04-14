"use client"

import { useState, useEffect } from "react"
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
  Briefcase,
  Loader2,
  Save,
  ArrowLeft,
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

function WorkerProfileContent() {
  const { t, language } = useLanguage()
  const { user, isLoaded } = useUser()
  const router = useRouter()

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isSavingSuccess, setIsSavingSuccess] = useState(false)

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [profession, setProfession] = useState("")
  const [hourlyRate, setHourlyRate] = useState("")
  const [experience, setExperience] = useState("")
  const [bio, setBio] = useState("")
  const [city, setCity] = useState("")
  const [state, setState] = useState("")

  useEffect(() => {
    if (isLoaded && user) {
      fetchUserData()
    }
  }, [isLoaded, user])

  const fetchUserData = async () => {
    try {
      const response = await fetch(`/api/users/${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setName(data.name || "")
        setPhone(data.phone || "")
        setProfession(data.profession || "")
        setHourlyRate(data.hourlyRate || "")
        setExperience(data.experience?.toString() || "")
        setBio(data.bio || "")
        setCity(data.city || "")
        setState(data.state || "")
      }
    } catch (error) {
      console.error("Error fetching user data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch(`/api/users/${user?.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          profession,
          hourlyRate,
          experience: experience ? parseInt(experience) : null,
          bio,
          city,
          state,
        }),
      })

      if (response.ok) {
        setIsSavingSuccess(true)
        setTimeout(() => setIsSavingSuccess(false), 2000)
      }
    } catch (error) {
      console.error("Error saving profile:", error)
    } finally {
      setIsSaving(false)
    }
  }

  if (!isLoaded || isLoading) {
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

      <div className="mx-auto max-w-2xl px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>{t("प्रोफाइल", "Profile")}</CardTitle>
              <CardDescription>
                {t("अपनी प्रोफाइल अपडेट करें", "Update your profile")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("नाम", "Name")}</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border-orange-200 dark:border-slate-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{t("फोन नंबर", "Phone Number")}</Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="border-orange-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t("पेशा", "Profession")}</Label>
                <Select value={profession} onValueChange={setProfession}>
                  <SelectTrigger className="border-orange-200 dark:border-slate-700">
                    <SelectValue
                      placeholder={t("पेशा चुनें", "Select profession")}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(professionLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="hourlyRate">
                    {t("प्रति घंटा दर (₹)", "Hourly Rate (₹)")}
                  </Label>
                  <Input
                    id="hourlyRate"
                    type="number"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    className="border-orange-200 dark:border-slate-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">
                    {t("अनुभव (साल)", "Experience (Years)")}
                  </Label>
                  <Input
                    id="experience"
                    type="number"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="border-orange-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">{t("शहर", "City")}</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="border-orange-200 dark:border-slate-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">{t("राज्य", "State")}</Label>
                  <Input
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="border-orange-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">
                  {t("अपने बारे में", "About Yourself")}
                </Label>
                <textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  className="w-full rounded-lg border border-orange-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("सेव हो रहा है...", "Saving...")}
                  </>
                ) : isSavingSuccess ? (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    {t("सेव हो गया!", "Saved!")}
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    {t("सेव करें", "Save Profile")}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default function WorkerProfilePage() {
  return (
    <LanguageProvider>
      <WorkerProfileContent />
    </LanguageProvider>
  )
}
