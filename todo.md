# Gunakan style Design Pallete dari file design.md

# sesuaikan lebar layour konten agar dapat memenuhi halaman website
# Ubah bahasa menjadi full bahasa inggris agar sesuai dengan kebutuhan Company


# Transisi State Tombol Submit: Saat form pengeluaran disubmit, ubah tombol secara halus (fade atau slide) menjadi ikon loading spinner. Setelah data tersimpan, ubah sejenak menjadi ikon centang hijau sebelum mengembalikan tombol ke bentuk semula.

# tambahkan fitur Export Laporan (PDF/CSV): Pengguna sering kali membutuhkan rekap data bulanan. Fitur ini sangat bernilai tambah dan bisa diproses dengan cepat

# Toast Notification Animasi: Ketika sebuah pengeluaran berhasil dihapus atau ditambahkan, munculkan notifikasi kecil (toast) dari sudut bawah atau atas layar yang meluncur (slide in) dan menghilang sendiri setelah 3 detik.

# Update
# sesuaikan lebar section searching agar mengisi seluruh halaman
# pindahkan button Export Csv ke sebelah kanan button search
# tambahkan animasi saat ingin edit data, jadi saat edit data akan muncul pop-up yang berisi detail data yang akan diubah 

# berikan validasi terlebih dahulu saat ingin menyimpan data yang di edit, saat ingin mengubah tipe, dan menghapus data
 

 # Update 2
 # ubah tampilan sapaan dan nama menjadi lebih besar layaknya aplikasi dashboard yang menarik
 # buatlah tampilanya menjadi lebih smooth
 # sesuaikan lagi tombol search karena masih tidak fit dengan tampilan sectionnya

 # berikan style yang menarik dari setiap card section sehingga dapat memiliki tampilan yang berbeda-beda sesuai dengan vibe seperti misalnya, tampilan card ballance dapat terlihat menonjol dibandingkan lainnya dan tampilan pemasukkan akan terlihat lebih positif dibandingkan pengeluaran

 # Update 3
 # ubah teks Hello agar lebih besar hampir seperti Ballance dan gunakan font typography yang sama dan sesuaikan warnanya agar menarik
 # ubah layout card income dan expense agar menjadi 2 card kanan kiri dibawah ballance
 # ubah judul trackerio menjadi " SanguBase " 

 # Update 4

 # Ubah layout card income dan expense menjadi, 2 card kanan dan kiri yang berada dibawah card ballance 
 # Ubah tampilan layout halaman agar lebih proporsional
 # Ubah tampilan card agar terlihat menarik dan memiliki shadow seperti desain 
 # Sesuaikan kembali agar terlihat lebih rapih
 # ubah warna font teks "Hello" dan angka di Ballance menjadi warna Accent


# Update 5
# Bisakah mengganti tombol untuk mengubah tampilan toggle dark dan light mode menjadi tombol yang memiliki animasi menggunakan kode dibawah ini

import { AnimatedThemeToggler } from "@/registry/magicui/animated-theme-toggler"

export function AnimatedThemeTogglerDemo() {
  return (
    <div className="flex justify-center p-6">
      <AnimatedThemeToggler />
    </div>
  )
}

# sesuaikan lagi search bar agar memanjang memenuhi card 
# sesuaikan penampilan data income stream dan expense stream karena tampilan teks data terpotong dan tidak dapat menampilkan data secara keseluruhan

