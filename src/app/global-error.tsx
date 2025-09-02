"use client"

import { motion } from "framer-motion"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-md"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <AlertTriangle className="w-10 h-10 text-red-600" />
            </motion.div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">Global xatolik</h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Jiddiy xatolik yuz berdi. Iltimos, sahifani yangilang yoki keyinroq qayta urinib ko'ring.
            </p>

            <div className="space-y-4">
              <Button onClick={reset} className="w-full">
                <RefreshCw className="w-4 h-4 mr-2" />
                Qayta urinish
              </Button>

              <Button variant="outline" onClick={() => (window.location.href = "/")} className="w-full">
                <Home className="w-4 h-4 mr-2" />
                Bosh sahifaga qaytish
              </Button>
            </div>

            {process.env.NODE_ENV === "development" && (
              <details className="mt-8 text-left">
                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                  Xatolik tafsilotlari (faqat development)
                </summary>
                <pre className="mt-2 text-xs bg-gray-100 p-4 rounded overflow-auto">{error.message}</pre>
              </details>
            )}
          </motion.div>
        </div>
      </body>
    </html>
  )
}
