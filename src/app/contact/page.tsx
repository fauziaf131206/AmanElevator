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
    projectType: "Small Machine Room Passenger Elevator",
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
      projectType: "Small Machine Room Passenger Elevator",
      message: "",
    });
    setFormSubmitted(false);
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Header Banner - Light Editorial */}
      <section className="bg-white border-b border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#2563EB] font-semibold mb-3">
            Konsultasi Teknis
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-[#0A192F]">
            Konsultasi Proyek &amp; Survei Lokasi
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl text-base sm:text-lg leading-relaxed">
            Kirimkan detail kebutuhan proyek Anda—mulai dari ukuran ruang luncur (hoistway), kapasitas beban, jumlah lantai, hingga jadwal survei lokasi—tim teknis PT. Anugerah Makmur Andalan siap membantu Anda.
          </p>
        </div>
      </section>

      {/* Main Content: Info & Form */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                Telepon Kantor &amp; Konsultasi Proyek
              </p>
              <a
                href="tel:+622174644348"
                className="text-2xl font-bold text-[#0A192F] hover:text-[#2563EB] transition-colors block"
              >
                021-7464 4348
              </a>
              <div className="mt-3 space-y-1 text-sm text-slate-600">
                <p className="font-semibold text-[#0A192F]">Layanan Ponsel / WhatsApp:</p>
                <p>
                  <a href="tel:+6281585424067" className="hover:text-[#2563EB] transition-colors">
                    081585424067
                  </a>{" "}
                  |{" "}
                  <a href="tel:+6281229029009" className="hover:text-[#2563EB] transition-colors">
                    081229029009
                  </a>{" "}
                  |{" "}
                  <a href="tel:+6281316213312" className="hover:text-[#2563EB] transition-colors">
                    081316213312
                  </a>
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                Email Resmi
              </p>
              <div className="space-y-1 text-sm">
                <a
                  href="mailto:aman.elevator@yahoo.com"
                  className="text-slate-700 hover:text-[#2563EB] transition-colors block font-medium"
                >
                  aman.elevator@yahoo.com
                </a>
                <a
                  href="mailto:info_amanelevators@yahoo.com"
                  className="text-slate-700 hover:text-[#2563EB] transition-colors block font-medium"
                >
                  info_amanelevators@yahoo.com
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                Kantor Pusat (Head Office)
              </p>
              <address className="not-italic text-sm text-slate-700 space-y-1 leading-relaxed">
                <p className="font-semibold text-[#0A192F]">
                  PT. Anugerah Makmur Andalan (AMAN Elevator)
                </p>
                <p>Vila Dago Tol Blok I-1 No. 12, Serua, Ciputat</p>
                <p>Tangerang Selatan - 15414, Indonesia</p>
              </address>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 border border-slate-200 shadow-sm">
            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-[#0A192F]">
                  Pesan Anda Telah Terkirim
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Terima kasih telah menghubungi PT. Anugerah Makmur Andalan. Tim teknis kami akan meninjau spesifikasi Anda dan segera menghubungi Anda kembali.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#0A192F] text-white cursor-pointer hover:bg-slate-800 transition-colors"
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
                      placeholder="Budi Santoso"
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
                      Perusahaan / Instansi
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="PT. Contoh Sejahtera"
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
                      placeholder="nama@perusahaan.co.id"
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
                      placeholder="0812-xxxx-xxxx"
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
                    Jenis Produk / Layanan
                  </label>
                  <select
                    id="projectType"
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                  >
                    <option value="Small Machine Room Passenger Elevator">
                      Small Machine Room Passenger Elevator
                    </option>
                    <option value="Machine Room-Less (MRL) Passenger Elevator">
                      Machine Room-Less (MRL) Passenger Elevator
                    </option>
                    <option value="Home Elevator">Home Elevator</option>
                    <option value="Observation Elevator">Observation Elevator</option>
                    <option value="Freight Elevator">Freight Elevator</option>
                    <option value="Automobile Elevator">Automobile Elevator</option>
                    <option value="Escalator (30°)">Escalator (30°)</option>
                    <option value="Moving Walk (12°)">Moving Walk (12°)</option>
                    <option value="Dumbwaiter Elevator">Dumbwaiter Elevator</option>
                    <option value="Perawatan / Modernisasi">
                      Perawatan Rutin / Modernisasi Elevator
                    </option>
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
                  className="w-full py-4 bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
              alt="Peta Lokasi Kantor Pusat PT. Anugerah Makmur Andalan"
              fill
              className="object-cover"
            />
            <div className="relative z-10 text-center p-6 bg-white/95 backdrop-blur-sm border border-slate-300 shadow max-w-sm">
              <MapPin className="w-6 h-6 text-[#2563EB] mx-auto mb-2" />
              <p className="font-bold text-[#0A192F] text-sm">
                Kantor Pusat AMAN Elevator
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Vila Dago Tol Blok I-1 No. 12, Serua, Ciputat, Tangerang Selatan - 15414
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F] uppercase tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-slate-500 text-xs mt-2 uppercase tracking-wider">
            Informasi seputar konsultasi, pengadaan, dan perawatan elevator
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {generalFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="py-4">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left py-2 font-semibold text-[#0A192F] hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[#2563EB]" : ""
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
