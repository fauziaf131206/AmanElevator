import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-black tracking-widest text-white uppercase">
                AMAN
              </span>
            </Link>
            <p className="text-xs text-slate-400 font-medium tracking-wide">
              PT. Anugerah Makmur Andalan
            </p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Meningkatkan standar transportasi vertikal melalui rekayasa superior, kepatuhan keselamatan internasional, dan layanan purna jual yang berdedikasi.
            </p>
            <div className="pt-2 text-xs text-slate-500">
              Sertifikasi Manajemen Mutu ISO 9001
            </div>
          </div>

          {/* Kolom Produk */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Produk
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/solutions/passenger-elevator" className="hover:text-white transition-colors">
                  Passenger Elevator
                </Link>
              </li>
              <li>
                <Link href="/solutions#home-lift" className="hover:text-white transition-colors">
                  Home Lift
                </Link>
              </li>
              <li>
                <Link href="/solutions#cargo-elevator" className="hover:text-white transition-colors">
                  Cargo Elevator
                </Link>
              </li>
              <li>
                <Link href="/solutions#dumbwaiter" className="hover:text-white transition-colors">
                  Dumbwaiter
                </Link>
              </li>
              <li>
                <Link href="/solutions#escalator" className="hover:text-white transition-colors">
                  Escalator &amp; Moving Walks
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom Layanan */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Layanan
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Instalasi Presisi
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Servis &amp; Perawatan Rutin
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Perbaikan &amp; Komponen
                </span>
              </li>
              <li>
                <span className="text-slate-400 hover:text-white transition-colors cursor-default">
                  Modernisasi Sistem
                </span>
              </li>
            </ul>
          </div>

          {/* Kolom Perusahaan */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Perusahaan
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Proyek &amp; Portofolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors inline-flex items-center gap-1">
                  Hubungi Kami <ArrowUpRight className="w-3 h-3 text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} PT. Anugerah Makmur Andalan. Hak cipta dilindungi undang-undang.</p>
          <div className="flex gap-6">
            <span>Standar Keselamatan EN 81-20/50</span>
            <span>Made for Indonesian Infrastructure</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
