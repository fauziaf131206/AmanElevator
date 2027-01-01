import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          {/* Informasi Perusahaan */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-black tracking-widest text-white uppercase">
                AMAN
              </span>
            </Link>
            <p className="text-xs text-slate-300 font-semibold tracking-wide">
              PT. Anugerah Makmur Andalan (AMAN Elevator)
            </p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Spesialis pengadaan, pemasangan, modernisasi, dan perawatan berkala (maintenance) elevator serta eskalator untuk gedung komersial, pabrik, hingga hunian sejak 2009.
            </p>
            <div className="pt-2 space-y-1 text-xs text-slate-400 leading-relaxed">
              <p>Vila Dago Tol Blok I-1 No. 12, Serua, Ciputat, Tangerang Selatan - 15414</p>
              <p>Telp: 021-7464 4348 | HP: 081585424067 / 081229029009 / 081316213312</p>
              <p>Email: aman.elevator@yahoo.com | info_amanelevators@yahoo.com</p>
            </div>
          </div>

          {/* Kolom Produk */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Produk Utama
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/solutions/small-machine-room-passenger-elevator"
                  className="hover:text-white transition-colors"
                >
                  Passenger Elevator (SMR)
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/mrl-passenger-elevator"
                  className="hover:text-white transition-colors"
                >
                  MRL Passenger Elevator
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/home-elevator"
                  className="hover:text-white transition-colors"
                >
                  Home Elevator
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/observation-elevator"
                  className="hover:text-white transition-colors"
                >
                  Observation Elevator
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/freight-elevator"
                  className="hover:text-white transition-colors"
                >
                  Freight Elevator
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/escalator"
                  className="hover:text-white transition-colors"
                >
                  Escalator &amp; Moving Walk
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
                <Link href="/solutions" className="text-slate-400 hover:text-white transition-colors">
                  Pengadaan &amp; Instalasi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Perawatan Rutin (Maintenance)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Perbaikan &amp; Suku Cadang
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Modernisasi Sistem Lift
                </Link>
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
                <Link href="/solutions" className="hover:text-white transition-colors">
                  Produk &amp; Layanan (9 Tipe)
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  Hubungi Kami <ArrowUpRight className="w-3 h-3 text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} PT. Anugerah Makmur Andalan (AMAN Elevator). Hak cipta dilindungi undang-undang.
          </p>
          <div className="flex gap-6">
            <span>Berdiri Sejak 2009</span>
            <span>Standar Keselamatan Internasional</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
