"use client"

import { useRouter } from "next/navigation"
import { SignUp as ClerkSignUp } from "@clerk/nextjs"
import { motion } from "framer-motion"
import { LanguageProvider, useLanguage } from "@/hooks/useLanguage"
import { Briefcase, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

function SignUpContent() {
  const { t, language, setLanguage } = useLanguage()
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-slate-900 dark:via-slate-900 dark:to-orange-950">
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

      <div className="relative mx-auto max-w-7xl px-4 py-6">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-600 hover:text-orange-600 dark:text-slate-400 dark:hover:text-orange-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("वापस जाएं", "Go Back")}</span>
        </button>
      </div>

      <div className="relative flex min-h-[calc(100vh-120px)] items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
              {t("नया खाता बनाएं", "Create New Account")}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {t("रोज़गार संकल्प में शामिल हों", "Join Rozgar Sankalp")}
            </p>
            <button
              onClick={() => setLanguage(language === "hi" ? "en" : "hi")}
              className="mx-auto mt-4 flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700 transition-all hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400"
            >
              {language === "hi" ? "🇮🇳" : "🇺🇸"}{" "}
              {language === "hi" ? "English" : "हिंदी"}
            </button>
          </div>

          <ClerkSignUp
            fallbackRedirectUrl="/onboarding"
            appearance={{
              elements: {
                formButtonPrimary: "bg-orange-500 hover:bg-orange-600",
                footer: "hidden",
              },
            }}
          />

          <div className="mt-6 text-center text-sm">
            <span className="text-slate-600 dark:text-slate-400">
              {t("पहले से खाता है?", "Already have an account?")}{" "}
            </span>
            <Link
              href="/sign-in"
              className="font-medium text-orange-600 hover:text-orange-700 dark:text-orange-400"
            >
              {t("साइन इन करें", "Sign In")}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function SignUpPage() {
  return (
    <LanguageProvider>
      <SignUpContent />
    </LanguageProvider>
  )
}
