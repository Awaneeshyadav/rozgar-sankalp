"use client"

import { useState, useEffect } from "react"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"
import {
  Briefcase,
  HardHat,
  Building2,
  MapPin,
  Loader2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"

const professions = [
  { value: "scaffolding", hi: "मचान कार्य", en: "Scaffolding" },
  { value: "carpenter", hi: "बढ़ई", en: "Carpenter" },
  { value: "plumber", hi: "प्लंबर", en: "Plumber" },
  { value: "electrician", hi: "इलेक्ट्रीशियन", en: "Electrician" },
  { value: "mason", hi: "राजमिस्त्री", en: "Mason" },
  { value: "painter", hi: "पेंटर", en: "Painter" },
  { value: "cleaner", hi: "सफाई कार्य", en: "Cleaner" },
  { value: "driver", hi: "ड्राइवर", en: "Driver" },
  { value: "cook", hi: "रसोइया", en: "Cook" },
  { value: "gardener", hi: "माली", en: "Gardener" },
  { value: "welder", hi: "वेल्डर", en: "Welder" },
  { value: "mechanic", hi: "मैकेनिक", en: "Mechanic" },
  { value: "tailor", hi: "दर्जी", en: "Tailor" },
  { value: "fitter", hi: "फिटर", en: "Fitter" },
  { value: "other", hi: "अन्य", en: "Other" },
]

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

function OnboardingContent() {
  const { t, language } = useLanguage()
  const { user, isLoaded } = useUser()
  const router = useRouter()

  const [step, setStep] = useState(1)
  const [role, setRole] = useState<"worker" | "hirer" | null>(null)
  const [location, setLocation] = useState<{
    latitude: number
    longitude: number
    city: string
    state: string
  } | null>(null)
  const [locationError, setLocationError] = useState("")
  const [locationAttempted, setLocationAttempted] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [isGettingLocation, setIsGettingLocation] = useState(false)

  // Worker specific
  const [profession, setProfession] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [hourlyRate, setHourlyRate] = useState("")
  const [experience, setExperience] = useState("")
  const [bio, setBio] = useState("")

  // Hirer specific
  const [companyName, setCompanyName] = useState("")
  const [address, setAddress] = useState("")

  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isLoaded && user) {
      setName(user.fullName || "")
      setPhone(user.phoneNumbers?.[0]?.phoneNumber || "")
    }
  }, [isLoaded, user])

  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(
        t(
          "आपका ब्राउज़र लोकेशन सपोर्ट नहीं करता।",
          "Your browser does not support location."
        )
      )
      return
    }

    setIsGettingLocation(true)
    setLocationError("")
    setLocationAttempted(true)

    const timeoutId = setTimeout(() => {
      setIsGettingLocation(false)
      setLocationError(t("लोकेशन टाइमआउट हो गई", "Location request timed out"))
    }, 15000)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        clearTimeout(timeoutId)
        const { latitude, longitude } = position.coords
        console.log("Got position:", latitude, longitude)

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          )
          const data = await response.json()
          console.log("Nominatim response:", data)
          setLocation({
            latitude,
            longitude,
            city:
              data.address?.city ||
              data.address?.town ||
              data.address?.village ||
              "Unknown",
            state: data.address?.state || "",
          })
        } catch (err) {
          console.error("Error fetching location:", err)
          setLocation({
            latitude,
            longitude,
            city: "Unknown",
            state: "",
          })
        }
        setIsGettingLocation(false)
      },
      (error) => {
        clearTimeout(timeoutId)
        console.error("Geolocation error:", error)
        let errorMessage = t(
          "लोकेशन की अनुमति नहीं मिली। कृपया अनुमति दें।",
          "Location permission denied. Please allow location access."
        )
        if (error.code === error.TIMEOUT) {
          errorMessage = t("लोकेशन टाइमआउट हो गई", "Location request timed out")
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = t("लोकेशन उपलब्ध नहीं है", "Location is not available")
        }
        setLocationError(errorMessage)
        setIsGettingLocation(false)
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    )
  }

  const handleSubmit = async () => {
    if (!role) return

    if (!user?.id) {
      setSubmitError("User not loaded. Please wait.")
      return
    }

    if (!location) {
      setLocationError(
        t("कृपया पहले लोकेशन दें", "Please provide location first")
      )
      return
    }

    setIsSubmitting(true)
    setSubmitError("")

    try {
      console.log("Submitting onboarding with:", {
        clerkUserId: user?.id,
        email: user?.emailAddresses?.[0]?.emailAddress,
        name,
        phone,
        role,
        latitude: location.latitude.toString(),
        longitude: location.longitude.toString(),
        city: location.city,
        state: location.state,
        locationEnabled: true,
        profession: role === "worker" ? profession : undefined,
        hourlyRate: role === "worker" ? hourlyRate : undefined,
        experience: role === "worker" ? parseInt(experience) : undefined,
        bio: role === "worker" ? bio : undefined,
        companyName: role === "hirer" ? companyName : undefined,
        address: role === "hirer" ? address : undefined,
      })

      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clerkUserId: user?.id,
          email: user?.emailAddresses?.[0]?.emailAddress,
          name,
          phone,
          role,
          latitude: location.latitude.toString(),
          longitude: location.longitude.toString(),
          city: location.city,
          state: location.state,
          locationEnabled: true,
          profession: role === "worker" ? profession : undefined,
          hourlyRate: role === "worker" ? hourlyRate : undefined,
          experience: role === "worker" ? parseInt(experience) : undefined,
          bio: role === "worker" ? bio : undefined,
          companyName: role === "hirer" ? companyName : undefined,
          address: role === "hirer" ? address : undefined,
        }),
      })

      const data = await response.json()
      console.log("Response:", response.status, data)

      if (response.ok) {
        if (data.userId) {
          localStorage.setItem("userId", data.userId)
        }
        router.push(role === "worker" ? "/worker" : "/hirer")
      } else {
        setSubmitError(data.error || "Failed to submit")
      }
    } catch (error) {
      console.error("Onboarding error:", error)
      setSubmitError("An error occurred")
    } finally {
      setIsSubmitting(false)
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 pt-20 dark:from-slate-900 dark:via-slate-900 dark:to-orange-950">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">रोज़गार संकल्प</span>
          </div>
        </div>

        <div className="mb-8 flex items-center justify-center gap-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <motion.div
                className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold ${
                  step >= s
                    ? "bg-gradient-to-br from-orange-500 to-orange-600 text-white"
                    : "bg-slate-200 text-slate-500 dark:bg-slate-700"
                }`}
                animate={step >= s ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
              </motion.div>
              {s < 3 && (
                <div
                  className={`h-1 w-12 rounded ${
                    step > s
                      ? "bg-gradient-to-r from-orange-500 to-orange-600"
                      : "bg-slate-200 dark:bg-slate-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="border-orange-100 shadow-xl dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              {step === 1 && t("आप क्या हैं?", "What are you?")}
              {step === 2 && t("लोकेशन साझा करें", "Share Your Location")}
              {step === 3 &&
                t("अपने बारे में जानकारी", "Tell us about yourself")}
            </CardTitle>
            <CardDescription className="text-center">
              {step === 1 && t("अपनी भूमिका चुनें", "Choose your role")}
              {step === 2 &&
                t(
                  "नज़दीकी काम खोजने के लिए लोकेशन ज़रूरी है",
                  "Location is needed to find nearby work"
                )}
              {step === 3 &&
                t("कुछ और जानकारी दें", "Provide some more details")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="grid gap-4 sm:grid-cols-2"
              >
                <motion.div variants={fadeInUp}>
                  <button
                    onClick={() => setRole("worker")}
                    className={`flex h-full w-full flex-col items-center gap-4 rounded-2xl border-2 p-8 transition-all ${
                      role === "worker"
                        ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                        : "border-slate-200 hover:border-orange-200 dark:border-slate-700"
                    }`}
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600">
                      <HardHat className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-lg font-semibold">
                        {t("मैं मजदूर/कारीगर हूं", "I'm a Worker")}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {t("मुझे रोज़गार चाहिए", "I want to find work")}
                      </p>
                    </div>
                    {role === "worker" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2"
                      >
                        <CheckCircle2 className="h-8 w-8 text-orange-500" />
                      </motion.div>
                    )}
                  </button>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <button
                    onClick={() => setRole("hirer")}
                    className={`relative flex h-full w-full flex-col items-center gap-4 rounded-2xl border-2 p-8 transition-all ${
                      role === "hirer"
                        ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                        : "border-slate-200 hover:border-orange-200 dark:border-slate-700"
                    }`}
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600">
                      <Building2 className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-lg font-semibold">
                        {t("मैं नियोक्ता हूं", "I'm a Hirer")}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {t("मुझे मजदूर चाहिए", "I want to hire workers")}
                      </p>
                    </div>
                    {role === "hirer" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2"
                      >
                        <CheckCircle2 className="h-8 w-8 text-orange-500" />
                      </motion.div>
                    )}
                  </button>
                </motion.div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-600"
                    animate={
                      location
                        ? { scale: [1, 1.1, 1] }
                        : { rotate: [0, 10, -10, 0] }
                    }
                    transition={{
                      duration: 1,
                      repeat: location ? 0 : Infinity,
                    }}
                  >
                    <MapPin className="h-12 w-12 text-white" />
                  </motion.div>

                  {location ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl bg-green-50 p-4 text-center dark:bg-green-900/20"
                    >
                      <p className="font-semibold text-green-700 dark:text-green-400">
                        <CheckCircle2 className="mr-2 inline h-5 w-5" />
                        {t("लोकेशन मिल गई!", "Location Found!")}
                      </p>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {location.city}, {location.state}
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      <Button
                        onClick={getLocation}
                        disabled={isGettingLocation}
                        size="lg"
                        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                      >
                        {isGettingLocation ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            {t("लोकेशन खोज रहे हैं...", "Finding location...")}
                          </>
                        ) : (
                          <>
                            <MapPin className="mr-2 h-5 w-5" />
                            {t("लोकेशन दें", "Get My Location")}
                          </>
                        )}
                      </Button>

                      {!location && locationAttempted && (
                        <Button
                          variant="outline"
                          onClick={() => {
                            setLocation({
                              latitude: 28.6139,
                              longitude: 77.209,
                              city: "New Delhi",
                              state: "Delhi",
                            })
                          }}
                          className="border-orange-200"
                        >
                          {t("दिल्ली (डिफ़ॉल्ट)", "Use Delhi (Default)")}
                        </Button>
                      )}
                    </>
                  )}

                  {locationError && (
                    <p className="text-sm text-red-500">{locationError}</p>
                  )}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t("आपका नाम", "Your Name")}</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("नाम दर्ज करें", "Enter name")}
                      className="border-orange-200 dark:border-slate-700"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      {t("फोन नंबर", "Phone Number")}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t("+91 XXXXX XXXXX", "+91 XXXXX XXXXX")}
                      className="border-orange-200 dark:border-slate-700"
                    />
                  </div>
                </div>

                {role === "worker" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="profession">
                        {t("आपका काम/पेशा", "Your Profession")}
                      </Label>
                      <Select value={profession} onValueChange={setProfession}>
                        <SelectTrigger className="border-orange-200 dark:border-slate-700">
                          <SelectValue
                            placeholder={t("पेशा चुनें", "Select profession")}
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {professions.map((p) => (
                            <SelectItem key={p.value} value={p.value}>
                              {language === "hi" ? p.hi : p.en}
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
                          placeholder={t("500", "500")}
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
                          placeholder={t("5", "5")}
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
                        placeholder={t(
                          "अपना परिचय दें...",
                          "Tell us about yourself..."
                        )}
                        rows={3}
                        className="w-full rounded-lg border border-orange-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                      />
                    </div>
                  </>
                )}

                {role === "hirer" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="companyName">
                        {t("कंपनी/संस्था का नाम", "Company/Organization Name")}
                      </Label>
                      <Input
                        id="companyName"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={t("कंपनी का नाम", "Company name")}
                        className="border-orange-200 dark:border-slate-700"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">{t("पता", "Address")}</Label>
                      <textarea
                        id="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder={t(
                          "अपना पूरा पता दर्ज करें...",
                          "Enter your full address..."
                        )}
                        rows={3}
                        className="w-full rounded-lg border border-orange-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                      />
                    </div>
                  </>
                )}

                {submitError && (
                  <p className="text-sm text-red-500">{submitError}</p>
                )}
              </motion.div>
            )}

            <div className="mt-8 flex justify-between">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="border-orange-200 hover:bg-orange-50 dark:border-slate-700"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t("पीछे", "Back")}
                </Button>
              )}

              {step < 3 ? (
                <Button
                  onClick={() => {
                    console.log(
                      "Step:",
                      step,
                      "Role:",
                      role,
                      "Location:",
                      location
                    )
                    setStep(step + 1)
                  }}
                  disabled={
                    (step === 1 && !role) || (step === 2 && !locationAttempted)
                  }
                  className="ml-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                >
                  {t("आगे बढ़ें", "Continue")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={
                    isSubmitting ||
                    (role === "worker" && !profession) ||
                    (role === "hirer" && !companyName)
                  }
                  className="ml-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t("सबमिट हो रहा है...", "Submitting...")}
                    </>
                  ) : (
                    <>
                      {t("शुरू करें", "Get Started")}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <LanguageProvider>
      <OnboardingContent />
    </LanguageProvider>
  )
}
