export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  productType: "passenger" | "bed" | "cargo" | "dumbwaiter";
  productLabel: string;
  floors: number;
  qty: number;
  image: string;
}

export const projectsData: ProjectItem[] = [
  // Passenger Lift & Bed Lift (30 entri)
  { id: "p-01", name: "Universitas Muhammadiyah", location: "Makassar", productType: "passenger", productLabel: "Passenger Lift", floors: 5, qty: 1, image: "/images/passenger-elevator.jpg" },
  { id: "p-02", name: "Universitas Muhammadiyah", location: "Solo", productType: "passenger", productLabel: "Passenger Lift", floors: 5, qty: 1, image: "/images/passenger-elevator.jpg" },
  { id: "p-03", name: "Hotel Kom. PLN", location: "Manado", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-hospitality.jpg" },
  { id: "p-04", name: "Gedung Perkantoran", location: "Karawaci, Tangerang", productType: "passenger", productLabel: "Passenger Lift", floors: 3, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-05", name: "Kejaksaan Tinggi", location: "Padang", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 2, image: "/images/sector-commercial.jpg" },
  { id: "p-06", name: "Rumah Tinggal", location: "Balikpapan", productType: "passenger", productLabel: "Passenger Lift", floors: 3, qty: 1, image: "/images/home-lift.jpg" },
  { id: "p-07", name: "Hotel Alila", location: "Petitenget, Denpasar", productType: "passenger", productLabel: "Passenger Lift", floors: 2, qty: 1, image: "/images/sector-hospitality.jpg" },
  { id: "p-08", name: "Klinik Jantung Nusantara", location: "Bekasi", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-healthcare.jpg" },
  { id: "p-09", name: "Rumah Tinggal", location: "Cipete, Jakarta Selatan", productType: "passenger", productLabel: "Passenger Lift", floors: 2, qty: 1, image: "/images/home-lift.jpg" },
  { id: "p-10", name: "Rabbani Asysa", location: "Sumedang", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/passenger-elevator.jpg" },
  { id: "p-11", name: "Rabbani Asysa", location: "Bandung", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 3, image: "/images/passenger-elevator.jpg" },
  { id: "p-12", name: "Rabbani Asysa", location: "Subang", productType: "passenger", productLabel: "Passenger Lift", floors: 6, qty: 1, image: "/images/passenger-elevator.jpg" },
  { id: "p-13", name: "Rabbani Asysa", location: "Purwakarta", productType: "passenger", productLabel: "Passenger Lift", floors: 3, qty: 1, image: "/images/passenger-elevator.jpg" },
  { id: "p-14", name: "Rabbani Asysa", location: "Depok", productType: "passenger", productLabel: "Passenger Lift", floors: 5, qty: 2, image: "/images/passenger-elevator.jpg" },
  { id: "p-15", name: "Kondo Kos", location: "Depok", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 2, image: "/images/sector-residential.jpg" },
  { id: "p-16", name: "Hotel The Green Peak", location: "Puncak, Bogor", productType: "passenger", productLabel: "Passenger Lift", floors: 5, qty: 3, image: "/images/sector-hospitality.jpg" },
  { id: "p-17", name: "Rumah Sakit Gigi dan Mulut", location: "Solo", productType: "passenger", productLabel: "Passenger Lift", floors: 10, qty: 1, image: "/images/sector-healthcare.jpg" },
  { id: "p-18", name: "Rumah Sakit Gigi dan Mulut", location: "Solo", productType: "bed", productLabel: "Bed Lift", floors: 10, qty: 1, image: "/images/sector-healthcare.jpg" },
  { id: "p-19", name: "RS Ibu dan Anak Permata", location: "Serang, Banten", productType: "bed", productLabel: "Bed Lift", floors: 3, qty: 1, image: "/images/sector-healthcare.jpg" },
  { id: "p-20", name: "Perkantoran / DKPP", location: "Utan Kayu, Jakarta Timur", productType: "passenger", productLabel: "Passenger Lift", floors: 3, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-21", name: "Perkantoran Shakira Adv", location: "Purwakarta", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-22", name: "Rumah Sakit Melati", location: "Tangerang", productType: "bed", productLabel: "Bed Lift", floors: 4, qty: 2, image: "/images/sector-healthcare.jpg" },
  { id: "p-23", name: "Petukangan Medical Center", location: "Ciledug", productType: "bed", productLabel: "Bed Lift", floors: 4, qty: 1, image: "/images/sector-healthcare.jpg" },
  { id: "p-24", name: "Perkantoran & Apartemen", location: "Tanah Kusir, Bintaro", productType: "passenger", productLabel: "Passenger Lift", floors: 8, qty: 2, image: "/images/sector-residential.jpg" },
  { id: "p-25", name: "Perkantoran PT. Meccaya", location: "Tambun", productType: "passenger", productLabel: "Passenger Lift", floors: 3, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-26", name: "Kantor Pegadaian", location: "Pekanbaru", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-27", name: "Perkantoran Enercon", location: "Ciputat, Jakarta Selatan", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-28", name: "Perkantoran ASB", location: "Cikupa, Tangerang", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-29", name: "Ruma Mode PIK", location: "PIK, Tangerang", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-commercial.jpg" },
  { id: "p-30", name: "Perkantoran PT. Ujung Galuh", location: "Tebet, Jakarta Selatan", productType: "passenger", productLabel: "Passenger Lift", floors: 4, qty: 1, image: "/images/sector-commercial.jpg" },

  // Lift Barang / Cargo Lift (6 entri)
  { id: "c-01", name: "Min Jaya Arconindo", location: "Haji Nawi, Jakarta Selatan", productType: "cargo", productLabel: "Cargo Lift", floors: 2, qty: 1, image: "/images/cargo-elevator.jpg" },
  { id: "c-02", name: "Rabbani Asysa", location: "Bandung", productType: "cargo", productLabel: "Cargo Lift", floors: 3, qty: 1, image: "/images/cargo-elevator.jpg" },
  { id: "c-03", name: "PT. Adis", location: "Majalengka", productType: "cargo", productLabel: "Cargo Lift", floors: 2, qty: 2, image: "/images/projects/adis-majalengka.jpg" },
  { id: "c-04", name: "PT. Jaya Inter", location: "Sunter, Solo, Semarang", productType: "cargo", productLabel: "Cargo Lift", floors: 4, qty: 6, image: "/images/cargo-elevator.jpg" },
  { id: "c-05", name: "PT. Komatsu", location: "Balikpapan", productType: "cargo", productLabel: "Cargo Lift", floors: 4, qty: 2, image: "/images/cargo-elevator.jpg" },
  { id: "c-06", name: "Hotel Aston Marina", location: "Ancol", productType: "cargo", productLabel: "Cargo Lift", floors: 3, qty: 1, image: "/images/cargo-elevator.jpg" },

  // Dumbwaiter (8 entri)
  { id: "d-01", name: "Restaurant Porto", location: "Tangerang", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 3, qty: 2, image: "/images/dumbwaiter.jpg" },
  { id: "d-02", name: "Hotel Alila", location: "Petitenget, Denpasar", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 5, qty: 1, image: "/images/dumbwaiter.jpg" },
  { id: "d-03", name: "PT. Mid Plaza Prima", location: "Menara BCA", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 3, qty: 1, image: "/images/dumbwaiter.jpg" },
  { id: "d-04", name: "PT. Brahma Adi Widya", location: "Kuningan", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 2, qty: 1, image: "/images/dumbwaiter.jpg" },
  { id: "d-05", name: "PT. Gita Maya Interbuana Golf", location: "Gunung Putri", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 2, qty: 2, image: "/images/dumbwaiter.jpg" },
  { id: "d-06", name: "Rimba Ayana", location: "Denpasar", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 3, qty: 1, image: "/images/dumbwaiter.jpg" },
  { id: "d-07", name: "PT. Pawon Wangi", location: "Sudirman", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 2, qty: 1, image: "/images/dumbwaiter.jpg" },
  { id: "d-08", name: "Restaurant Hope Town", location: "Kuningan", productType: "dumbwaiter", productLabel: "Dumbwaiter", floors: 2, qty: 1, image: "/images/dumbwaiter.jpg" },
];
