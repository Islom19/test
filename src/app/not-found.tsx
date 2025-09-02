"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Home, Search, ArrowLeft, RefreshCw, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function NotFound() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Floating animation for background elements
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setIsLoading(true)
      // Simulate search
      setTimeout(() => {
        setIsLoading(false)
        window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
      }, 1000)
    }
  }

  const quickLinks = [
    { title: "Bosh sahifa", href: "/", icon: Home },
    { title: "Biz haqimizda", href: "/about", icon: MapPin },
    { title: "Yangiliklar", href: "/news", icon: Search },
    { title: "Bog'lanish", href: "/contact", icon: Mail },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full opacity-20"
          animate={floatingAnimation}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-purple-200 rounded-full opacity-20"
          animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 1 } }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-40 h-40 bg-amber-200 rounded-full opacity-20"
          animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 2 } }}
        />
        <motion.div
          className="absolute bottom-20 right-1/3 w-28 h-28 bg-green-200 rounded-full opacity-20"
          animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 0.5 } }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 flex items-center justify-center min-h-screen">
        <div className="text-center max-w-4xl">
          {/* 404 Number Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 leading-none">
              404
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 mb-4"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Sahifa topilmadi</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki boshqa joyga ko'chirilgan. Quyidagi variantlardan
              birini tanlang yoki bosh sahifaga qayting.
            </p>
          </motion.div>

     

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12"
          >
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.href}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Link href={link.href}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group">
                    <CardContent className="p-6 text-center">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:from-purple-500 group-hover:to-amber-500 transition-all duration-300"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <link.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {link.title}
                      </h4>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button asChild size="lg" className="min-w-[200px]">
              <Link href="/">
                <Home className="w-5 h-5 mr-2" />
                Bosh sahifaga qaytish
              </Link>
            </Button>

            <Button variant="outline" size="lg" onClick={() => window.history.back()} className="min-w-[200px]">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Orqaga qaytish
            </Button>
          </motion.div>

         
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent pointer-events-none" />
    </div>
  )
}
