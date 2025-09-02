import type { Metadata } from "next"
import ContactPageContent from "./contact-content"

export const metadata: Metadata = {
  title: "Biz bilan bog'laning ",
  description: "Fanlar akademiyasi Tarix instituti bilan bog'lanish ma'lumotlari va aloqa formasi",
  keywords: "aloqa, bog'lanish, tarix instituti, fanlar akademiyasi, telefon, manzil",
}

export default function ContactPage() {
  return <ContactPageContent />
}
