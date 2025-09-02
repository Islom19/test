'use client';

import type React from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sendMessage } from '@/lib/sendMessage';

export default function ContactPageContent() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.message) {
      setSubmitStatus({
        type: 'error',
        message: "Barcha maydonlarni to'ldiring",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const res = sendMessage(formData);

      if (res.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beramiz.',
        });
        setFormData({ name: '', phone: '', message: '' });
      } else {
        setSubmitStatus({
          type: 'error',
          message: "Xatolik yuz berdi. Qaytadan urinib ko'ring.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: "Tarmoq xatoligi. Qaytadan urinib ko'ring.",
      });
    } finally {
      setIsSubmitting(false);
    }

    // Clear status after 5 seconds
    setTimeout(() => {
      setSubmitStatus({ type: null, message: '' });
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Side - Contact Form */}
          <motion.div
            className="bg-white p-8 lg:p-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-md">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Biz bilan bog'laning</h1>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Agar sizda savollar yoki takliflar bo'lsa, biz bilan bog'laning. Sizning fikringiz biz uchun muhim!
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ismingiz"
                    required
                    disabled={isSubmitting}
                    className="w-full h-12 px-0 py-3 bg-transparent border-0 border-b-2 border-gray-200 rounded-none text-gray-900 placeholder:text-gray-500 focus:border-gray-400 focus:outline-none focus:ring-0 disabled:opacity-50"
                    style={{
                      boxShadow: 'none',
                      WebkitAppearance: 'none',
                      MozAppearance: 'none',
                    }}
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Telefon raqamingiz"
                    required
                    disabled={isSubmitting}
                    className="w-full h-12 px-0 py-3 bg-transparent border-0 border-b-2 border-gray-200 rounded-none text-gray-900 placeholder:text-gray-500 focus:border-gray-400 focus:outline-none focus:ring-0 disabled:opacity-50"
                    style={{
                      boxShadow: 'none',
                      WebkitAppearance: 'none',
                      MozAppearance: 'none',
                    }}
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Xabaringiz"
                    rows={4}
                    required
                    disabled={isSubmitting}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b-2 border-gray-200 rounded-none text-gray-900 placeholder:text-gray-500 focus:border-gray-400 focus:outline-none focus:ring-0 resize-none disabled:opacity-50"
                    style={{
                      boxShadow: 'none',
                      WebkitAppearance: 'none',
                      MozAppearance: 'none',
                    }}
                  />
                </div>

                {/* Status Message */}
                {submitStatus.type && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center gap-2 text-sm p-3 rounded ${
                      submitStatus.type === 'success'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {submitStatus.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span>{submitStatus.message}</span>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-none"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Yuborilmoqda...
                    </div>
                  ) : (
                    'Yuborish'
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Right Side - Contact Information */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gray-800 text-white p-8 lg:p-12 h-full relative">
              {/* Orange accent */}
              <div className="absolute top-0 left-0 w-16 h-16 bg-orange-500"></div>

              <div className="relative z-10 pt-8">
                <h2 className="text-2xl font-bold mb-8">Ma'lumot</h2>

                <div className="space-y-6">
                  <a href="mailto:info@fati.uz" className="flex items-start space-x-4 text-white hover:underline">
                    <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>info@fati.uz</span>
                  </a>

                  <a href="tel:+998712333991" className="flex items-start space-x-4 text-white hover:underline">
                    <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>+998 (71) 233-39-91</span>
                  </a>

                  <a
                    href="https://yandex.uz/maps/-/CHgcuN~e"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start space-x-4 text-white hover:underline leading-relaxed"
                  >
                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>
                      100060, Toshkent shahri Mirobod tumani
                      <br />
                      Shahrisabz tor ko'chasi, 5-uy
                    </span>
                  </a>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-5 h-5 mt-1 text-white flex-shrink-0" />
                    <span className="text-white">09:00 - 18:00</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
