"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Briefcase,
  Mail,
  MapPin,
  Clock,
  Shield,
  Users,
  IndianRupee,
  Star,
  Menu,
  X,
  ArrowRight,
  Heart,
  CheckCircle2,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const slideIn = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
}

const floatingAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
}

function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <motion.button
      onClick={toggleLanguage}
      className="flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700 transition-all hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:hover:bg-orange-900/50"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <motion.div
        animate={{ rotate: language === "hi" ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {language === "hi" ? "🇮🇳" : "🇺🇸"}
      </motion.div>
      <span>{language === "hi" ? "हिंदी" : "English"}</span>
    </motion.button>
  )
}

function Navigation() {
  const { t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: t("होम", "Home"), href: "#home" },
    { label: t("विशेषताएं", "Features"), href: "#features" },
    { label: t("कैसे काम करता है", "How It Works"), href: "#how-it-works" },
    { label: t("संपर्क करें", "Contact"), href: "#contact" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 shadow-lg backdrop-blur-md dark:bg-slate-900/95"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              {t("रोज़गार संकल्प", "Rozgar Sankalp")}
            </span>
          </motion.div>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-orange-600 dark:text-slate-300 dark:hover:text-orange-400"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <LanguageToggle />
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block"
            >
              <Link href="/sign-up">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg hover:from-orange-600 hover:to-orange-700">
                  {t("अभी शामिल हों", "Join Now")}
                </Button>
              </Link>
            </motion.div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white md:hidden dark:bg-slate-900"
          >
            <div className="space-y-4 px-4 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block text-slate-600 dark:text-slate-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                {t("अभी शामिल हों", "Join Now")}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

function HeroSection() {
  const { t } = useLanguage()
  const [mounted] = useState(false)
  void mounted

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 pt-16 dark:from-slate-900 dark:via-slate-900 dark:to-orange-950"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:flex lg:items-center lg:gap-12 lg:py-32">
        <motion.div
          className="lg:w-1/2"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
            variants={slideIn}
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
            >
              <Star className="h-4 w-4 fill-orange-500 text-orange-500" />
            </motion.span>
            {t("₹50,000+ मजदूर जुड़ चुके हैं", "50,000+ Workers Connected")}
          </motion.div>

          <motion.h1
            className="mb-6 text-4xl leading-tight font-bold text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            variants={fadeInUp}
          >
            {t("हर दिन का काम,", "Every Day Work,")}
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              {t("हर दिन की कमाई", "Every Day Earnings")}
            </span>
          </motion.h1>

          <motion.p
            className="mb-8 text-lg text-slate-600 dark:text-slate-300"
            variants={fadeInUp}
          >
            {t(
              "रोज़गार संकल्प से जुड़ें और पाएं अपने क्षेत्र में दैनिक काम। मचान, बढ़ई, प्लंबर, इलेक्ट्रीशियन - सभी के लिए अवसर।",
              "Join Rozgar Sankalp and find daily work in your area. Scaffolding, carpentry, plumbing, electrical - opportunities for everyone."
            )}
          </motion.p>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
            variants={fadeInUp}
          >
            <Link href="/sign-up">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl hover:from-orange-600 hover:to-orange-700"
                >
                  <motion.span
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative flex items-center gap-2">
                    {t("काम खोजें", "Find Work")}
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </span>
                </Button>
              </motion.div>
            </Link>

            <Link href="/sign-up">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950"
                >
                  {t("नियोक्ता बनें", "Hire Workers")}
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            className="mt-10 flex items-center gap-6"
            variants={fadeInUp}
          >
            <div className="flex -space-x-3">
              {["👷", "👨‍🔧", "👩‍🏭", "👨‍🍳"].map((emoji, i) => (
                <motion.div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-lg dark:border-slate-800"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-white">
                {t("4.9/5", "4.9/5")}
              </span>{" "}
              {t("मजदूर रेटिंग", "Worker Rating")}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 lg:mt-0 lg:w-1/2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative">
            <motion.div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-orange-400 to-amber-400 opacity-20 blur-xl"
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <motion.div
              variants={floatingAnimation}
              animate="animate"
              className="relative"
            >
              <Image
                src="/hero-worker.png"
                alt={t("मजदूर", "Worker")}
                width={600}
                height={500}
                className="relative z-10 rounded-3xl shadow-2xl"
                priority
              />
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 z-20 rounded-2xl bg-white p-4 shadow-xl dark:bg-slate-800"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <IndianRupee className="h-6 w-6 text-green-600" />
                </motion.div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("आज की कमाई", "Today's Earnings")}
                  </p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">
                    ₹2,500+
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-4 -right-4 z-20 rounded-2xl bg-white p-4 shadow-xl dark:bg-slate-800"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                </motion.div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("नई नौकरी", "New Job")}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {t("15 मिनट पहले", "15 mins ago")}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function StatsSection() {
  const { t } = useLanguage()

  const stats = [
    {
      value: "50,000+",
      label: t("सक्रिय मजदूर", "Active Workers"),
      icon: Users,
    },
    {
      value: "₹2Cr+",
      label: t("भुगतान किया", "Payments Made"),
      icon: IndianRupee,
    },
    { value: "10,000+", label: t("दैनिक काम", "Daily Jobs"), icon: Briefcase },
    { value: "100%", label: t("मुफ्त सेवा", "Free Service"), icon: Heart },
  ]

  return (
    <section className="relative -mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 p-8 shadow-2xl dark:from-orange-600 dark:via-orange-700 dark:to-amber-600"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl"
            animate={{ scale: [1, 1.2, 1], rotate: [360, 180, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />

          <div className="relative grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <motion.div
                  className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <stat.icon className="h-7 w-7 text-white" />
                </motion.div>
                <motion.p
                  className="text-3xl font-bold text-white"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.p>
                <p className="mt-1 text-sm text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: MapPin,
      title: t("स्थानीय काम", "Local Jobs"),
      description: t(
        "अपने आस-पास का काम खोजें, दूर न जाएं",
        "Find work near you, no need to travel far"
      ),
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Clock,
      title: t("तुरंत संपर्क", "Instant Connect"),
      description: t(
        "नियोक्ता से सीधे बात करें, जल्दी काम पाएं",
        "Talk directly to employers, get work faster"
      ),
      color: "from-green-500 to-green-600",
    },
    {
      icon: IndianRupee,
      title: t("सुरक्षित भुगतान", "Secure Payments"),
      description: t(
        "काम पूरा हुआ, पैसे मिले - गारंटी",
        "Work done, money received - Guaranteed"
      ),
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Shield,
      title: t("वेरिफाइड नियोक्ता", "Verified Employers"),
      description: t(
        "सभी नियोक्ताओं की जांच होती है",
        "All employers are verified"
      ),
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Calendar,
      title: t("डेमो बुक करें", "Book Demo"),
      description: t(
        "ऐप का डेमो मांगें, समझें कैसे काम करता है",
        "Request a demo, understand how it works"
      ),
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: Users,
      title: t("समुदाय सहायता", "Community Support"),
      description: t(
        "दूसरों से मदद लें, अपना नेटवर्क बनाएं",
        "Help from others, build your network"
      ),
      color: "from-cyan-500 to-cyan-600",
    },
  ]

  return (
    <section id="features" className="bg-white py-24 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="mb-4 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
            whileHover={{ scale: 1.05 }}
          >
            {t("विशेषताएं", "Features")}
          </motion.span>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            {t("क्यों चुनें रोज़गार संकल्प?", "Why Choose Rozgar Sankalp?")}
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
            {t(
              "हम समझते हैं कि आपके लिए हर दिन का काम जरूरी है। हम इसे आसान बनाते हैं।",
              "We understand that every day's work matters to you. We make it easy."
            )}
          </p>
        </motion.div>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-orange-200 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br ${feature.color} p-3 text-white shadow-lg`}
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <feature.icon className="h-6 w-6" />
              </motion.div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
              <motion.div className="absolute -right-2 -bottom-2 h-20 w-20 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 opacity-0 transition-opacity group-hover:opacity-100 dark:from-orange-900/20 dark:to-amber-900/20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  const { t } = useLanguage()

  const steps = [
    {
      number: "01",
      title: t("फोन नंबर से रजिस्टर करें", "Register with Phone Number"),
      description: t(
        "बस अपना मोबाइल नंबर डालें, कोई पासवर्ड नहीं",
        "Just enter your mobile number, no password needed"
      ),
    },
    {
      number: "02",
      title: t("अपना काम चुनें", "Choose Your Work"),
      description: t(
        "मचान, प्लंबिंग, बिजली - जो आप जानते हैं वो करें",
        "Scaffolding, plumbing, electrical - do what you know"
      ),
    },
    {
      number: "03",
      title: t("काम स्वीकार करें", "Accept the Job"),
      description: t(
        "नियोक्ता से बात करें, कीमत तय करें, काम शुरू करें",
        "Talk to employer, set price, start work"
      ),
    },
    {
      number: "04",
      title: t("पैसे पाएं", "Get Paid"),
      description: t(
        "काम पूरा, पैसे मिले - सीधे UPI या कैश",
        "Work done, money received - directly UPI or cash"
      ),
    },
  ]

  return (
    <section
      id="how-it-works"
      className="bg-gradient-to-b from-slate-50 to-white py-24 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="mb-4 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
            {t("कैसे काम करता है", "How It Works")}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            {t("4 आसान कदम", "4 Simple Steps")}
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
            {t(
              "30 सेकंड में रजिस्टर करें और आज ही काम शुरू करें",
              "Register in 30 seconds and start working today"
            )}
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="absolute top-0 left-1/2 hidden h-full w-1 -translate-x-1/2 bg-gradient-to-b from-orange-500 to-amber-500 lg:block"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className={`flex flex-col items-center gap-8 lg:flex-row ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="lg:w-1/2">
                  <motion.div
                    className="relative rounded-2xl bg-white p-8 shadow-xl dark:bg-slate-800"
                    whileHover={{ scale: 1.02 }}
                  >
                    <motion.span
                      className="absolute -top-4 -left-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-xl font-bold text-white shadow-lg"
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    >
                      {step.number}
                    </motion.span>
                    <h3 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
                <div className="hidden lg:flex lg:w-1/2 lg:justify-center">
                  <motion.div
                    className="h-4 w-4 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  const { t } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500" />

      <motion.div
        className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="mb-6 text-4xl font-bold text-white sm:text-5xl"
            animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {t(
              "आज ही शुरू करें अपना कमाई का सफर!",
              "Start Your Earning Journey Today!"
            )}
          </motion.h2>
          <p className="mx-auto mb-10 max-w-2xl text-xl text-white/90">
            {t(
              "हज़ारों मजदूर पहले से जुड़े हैं। अब आपकी बारी है। मुफ्त रजिस्ट्रेशन, कोई शुल्क नहीं।",
              "Thousands of workers already connected. Now it's your turn. Free registration, no fees."
            )}
          </p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            <Link href="/sign-up">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(234, 88, 12, 0.3)",
                    "0 0 40px rgba(234, 88, 12, 0.5)",
                    "0 0 20px rgba(234, 88, 12, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Button
                  size="lg"
                  className="relative overflow-hidden bg-white text-orange-600 shadow-2xl hover:bg-orange-50"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-orange-100 to-amber-100"
                    initial={{ x: "-100%" }}
                    animate={{ x: isHovered ? "100%" : "-100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative flex items-center gap-2">
                    <ArrowRight className="h-5 w-5" />
                    {t("अभी शामिल हों", "Join Now")}
                  </span>
                </Button>
              </motion.div>
            </Link>

            <a href="mailto:demo@rozgarsankalp.com?subject=Demo Request - Rozgar Sankalp&body=नमस्ते, मुझे Rozgar Sankalp का डेमो चाहिए।">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/20"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  {t("डेमो मांगें", "Request Demo")}
                </Button>
              </motion.div>
            </a>
          </motion.div>

          <motion.div
            className="mt-12 flex items-center justify-center gap-2 text-white/80"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <CheckCircle2 className="h-5 w-5" />
            <span>
              {t(
                "100% मुफ्त • तुरंत शुरू • 24/7 सहायता",
                "100% Free • Start Instantly • 24/7 Support"
              )}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const { t } = useLanguage()

  const testimonials = [
    {
      name: t("राजेश कुमार", "Rajesh Kumar"),
      role: t("मचान कार्य (Scaffolding)", "Scaffolding Worker"),
      content: t(
        "पहले सड़क पर खड़े होकर काम ढूंढते थे। अब Rozgar Sankalp से रोज़ काम मिलता है। महीने में ₹45,000 तक कमा लेता हूं।",
        "Used to stand on the road looking for work. Now with Rozgar Sankalp, I get work every day. Earn up to ₹45,000 per month."
      ),
      rating: 5,
    },
    {
      name: t("सुनीता देवी", "Sunita Devi"),
      role: t("घरेलू सफाई कार्य", "House Cleaning Work"),
      content: t(
        "इस ऐप से मुझे अपने घर के पास ही काम मिल गया। अब बच्चों को भी संभाल लेती हूं और पैसे भी कमाती हूं।",
        "Got work near my home with this app. Now I can take care of kids and also earn money."
      ),
      rating: 5,
    },
    {
      name: t("मोहन लाल", "Mohan Lal"),
      role: t("प्लंबर", "Plumber"),
      content: t(
        "नए ग्राहक मिलने लगे हैं। पहले दिन में 2-3 काम होता था, अब 5-6 काम हो जाता है। बहुत अच्छा ऐप है।",
        "Getting new customers now. Used to do 2-3 jobs a day, now doing 5-6 jobs. Very good app."
      ),
      rating: 5,
    },
  ]

  return (
    <section className="bg-slate-50 py-24 dark:bg-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="mb-4 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
            {t("प्रशंसापत्र", "Testimonials")}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            {t("हमारे मजदूर क्या कहते हैं", "What Our Workers Say")}
          </h2>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-3"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:shadow-xl dark:bg-slate-900"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <motion.span
                    key={j}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * j }}
                  >
                    <Star className="h-5 w-5 fill-orange-400 text-orange-400" />
                  </motion.span>
                ))}
              </div>
              <p className="mb-6 text-slate-600 dark:text-slate-400">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-400 text-lg font-bold text-white"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {testimonial.name.charAt(0)}
                </motion.div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-slate-900 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">रोज़गार संकल्प</span>
            </div>
            <p className="mb-6 max-w-md text-slate-400">
              {t(
                "भारत के श्रमिकों को हर दिन का काम और हर दिन की कमाई। रोज़गार संकल्प - हर घर में रोज़गार का संकल्प।",
                "Daily work and daily earnings for India's laborers. Rozgar Sankalp - the promise of employment in every home."
              )}
            </p>
            <div className="flex gap-4">
              {["Facebook", "Twitter", "Instagram", "WhatsApp"].map(
                (social) => (
                  <motion.a
                    key={social}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-orange-500"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="text-xs">{social.charAt(0)}</span>
                  </motion.a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              {t("त्वरित लिंक", "Quick Links")}
            </h4>
            <ul className="space-y-2 text-slate-400">
              {[
                t("हमारे बारे में", "About Us"),
                t("संपर्क करें", "Contact"),
                t("सहायता केंद्र", "Help Center"),
                t("गोपनीयता नीति", "Privacy Policy"),
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="transition-colors hover:text-orange-400"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">
              {t("संपर्क करें", "Contact")}
            </h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:contact@rozgarsankalp.com"
                  className="hover:text-orange-400"
                >
                  contact@rozgarsankalp.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{t("नई दिल्ली, भारत", "New Delhi, India")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>
            © 2024 {t("रोज़गार संकल्प", "Rozgar Sankalp")}.{" "}
            {t("सर्वाधिकार सुरक्षित", "All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
  )
}

function LandingPageContent() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  )
}

export default function Home() {
  return (
    <LanguageProvider>
      <LandingPageContent />
    </LanguageProvider>
  )
}
