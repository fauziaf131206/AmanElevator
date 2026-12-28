"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Send, ChevronDown, CheckCircle } from "lucide-react";
import { generalFaqs } from "@/data/faq";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    projectType: "Commercial Building",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(generalFaqs[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      company: "",
      email: "",
      phone: "",
      projectType: "Commercial Building",
      message: "",
    });
    setFormSubmitted(false);
  };

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-navy-950 text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 engineering-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold mb-3">
            Konsultasi Teknis
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase leading-tight">
            Let&apos;s Talk.
          </h1>
          <p className="mt-4 text-slate-300 max-w-xl text-base sm:text-lg leading-relaxed">
            Punya kebutuhan elevator untuk proyek Anda? Tim engineer kami siap memberikan solusi vertikal transportasi terbaik untuk bangunan Anda.
          </p>
        </div>
      </section>

      {/* Main Content: Info & Form */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
                Sales &amp; Inquiry
              </p>
              <a
                href="tel:+62215550123"
                className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition-colors block"
              >
                +62 21 555 0123
              </a>
              <a
                href="mailto:sales@aman-elevator.co.id"
                className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
              >
                sales@aman-elevator.co.id
              </a>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
                Technical Support (24/7)
              </p>
              <a
                href="tel:+62215550124"
                className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition-colors block"
              >
                +62 21 555 0124
              </a>
              <a
                href="mailto:support@aman-elevator.co.id"
                className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
              >
                support@aman-elevator.co.id
              </a>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                Headquarters
              </p>
              <address className="not-italic text-sm text-slate-700 space-y-1">
                <p className="font-semibold text-slate-900">PT. Anugerah Makmur Andalan</p>
                <p>Jl. Jend. Sudirman Kav. 21, Wisma AMAN Lt. 15</p>
                <p>Jakarta Selatan 12920, Indonesia</p>
              </address>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 border border-slate-200 shadow-sm">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-slate-900">
                  Pesan Anda Telah Terkirim
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Terima kasih telah menghubungi AMAN. Tim engineer teknis kami akan meninjau spesifikasi Anda dan merespons dalam 1x24 jam kerja.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-slate-900 text-white cursor-pointer hover:bg-slate-800 transition-colors"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="fullName"
                      required
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      Perusahaan / Organisasi
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="PT. Maju Mundur"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      Email Bisnis *
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      WhatsApp / Telepon *
                    </label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      placeholder="+62 812 3456 7890"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Jenis Proyek
                  </label>
                  <select
                    id="projectType"
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                  >
                    <option value="Commercial Building">Gedung Komersial / Perkantoran</option>
                    <option value="Residential">Residensial / Apartemen</option>
                    <option value="Home Lift">Private Luxury Villa / Home Lift</option>
                    <option value="Industrial">Industri / Pabrik / Gudang</option>
                    <option value="Hospital">Rumah Sakit / Fasilitas Medis</option>
                    <option value="Modernization">Modernisasi Elevator Lama</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
                  >
                    Pesan / Spesifikasi Kebutuhan *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Jelaskan kebutuhan kapasitas, jumlah lantai, lokasi proyek, dan jadwal pelaksanaan..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-slate-100 py-16 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-200 border border-slate-300 h-64 sm:h-80 relative flex items-center justify-center overflow-hidden">
            <Image
              src="/images/map-jakarta.jpg"
              alt="Peta Lokasi Kantor AMAN Sudirman Kuningan Jakarta"
              fill
              className="object-cover"
            />
            <div className="relative z-10 text-center p-6 bg-white/95 backdrop-blur-sm border border-slate-300 shadow max-w-sm">
              <MapPin className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="font-bold text-slate-900 text-sm">Wisma AMAN - Lt. 15</p>
              <p className="text-xs text-slate-600 mt-1">
                Jl. Jend. Sudirman Kav. 21, Jakarta Selatan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-xs mt-2 uppercase tracking-wider">
            Pertanyaan yang sering diajukan seputar konsultasi dan proyek
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {generalFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="py-4">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left py-2 font-semibold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? "rotate-180 text-blue-600" : ""
                      }`}
                  />
                </button>
                {isOpen && (
                  <div className="pt-2 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
