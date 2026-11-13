import { SolutionItem } from "@/types";

export const solutionsData: SolutionItem[] = [
  {
    id: "passenger-elevator",
    slug: "passenger-elevator",
    number: "01",
    title: "Passenger Elevator",
    category: "Komersial",
    description:
      "Dirancang untuk gedung bertingkat tinggi dengan fokus pada kecepatan, keamanan, dan kenyamanan penumpang. Teknologi penggerak mutakhir meminimalkan getaran dan memaksimalkan efisiensi energi.",
    image: "/images/passenger-elevator.jpg",
    specsUrl: "/solutions/passenger-elevator",
    highlights: ["Mulai 450kg - 2000kg+", "Kecepatan hingga 4.0 m/s", "Sistem VVVF Pintar"],
  },
  {
    id: "home-lift",
    slug: "home-lift",
    number: "02",
    title: "Home Lift",
    category: "Residensial",
    description:
      "Solusi elegan untuk mobilitas rumah pribadi. Membutuhkan ruang minimal tanpa ruang mesin (MRL), beroperasi dengan hening, dan dapat dikustomisasi sesuai interior rumah Anda.",
    image: "/images/home-lift.jpg",
    specsUrl: "/solutions/passenger-elevator", // fallback or detail
    highlights: ["Hemat Ruang (MRL)", "Operasi Hening", "Finishing Interior Elegan"],
  },
  {
    id: "cargo-elevator",
    slug: "cargo-elevator",
    number: "03",
    title: "Cargo Elevator",
    category: "Industrial",
    description:
      "Kapasitas angkut masif yang dibangun dengan daya tahan luar biasa. Sangat cocok untuk pabrik, gudang, dan pusat perbelanjaan yang membutuhkan pergerakan barang bervolume besar secara terus-menerus.",
    image: "/images/cargo-elevator.jpg",
    specsUrl: "/solutions/passenger-elevator",
    highlights: ["Kapasitas Angkut Besar", "Struktur Baja Kokoh", "Ketahanan Operasional Tinggi"],
  },
  {
    id: "escalator",
    slug: "escalator",
    number: "04",
    title: "Escalator & Moving Walks",
    category: "Publik",
    description:
      "Manajemen arus penumpang yang optimal untuk ruang publik berkapasitas tinggi. Desain kokoh dengan sistem keamanan ganda untuk memastikan kelancaran operasional di stasiun, bandara, maupun mall.",
    image: "/images/escalator.jpg",
    specsUrl: "/solutions/passenger-elevator",
    highlights: ["Arus Berkelanjutan", "Sistem Keamanan Ganda", "Hemat Daya Cerdas"],
  },
  {
    id: "dumbwaiter",
    slug: "dumbwaiter",
    number: "05",
    title: "Dumbwaiter",
    category: "Komersial",
    description:
      "Solusi angkut barang ringan efisien untuk perhotelan, restoran, dan rumah sakit dengan standar higienis dan kecepatan optimal.",
    image: "/images/dumbwaiter.jpg",
    specsUrl: "/solutions/passenger-elevator",
    highlights: ["Stainless Steel Food Grade", "Kompak & Efisien", "Perawatan Mudah"],
  },
];
