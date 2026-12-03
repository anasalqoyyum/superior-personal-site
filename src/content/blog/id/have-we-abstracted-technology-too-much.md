---
title: 'Apa kita udah terlalu banyak mengabstraksi teknologi?'
summary: 'Software modern menyembunyikan kerumitan dengan sangat baik sampai pemakaian sehari-hari jarang lagi ngajarin cara kerja komputer, dan AI agent bikin jarak itu makin jauh.'
publishedAt: '2026-12-01'
thumbnail: '/assets/have-we-abstracted-technology-too-much-cover.webp'
thumbnailAlt: 'Tulisan "Have we abstracted technology too much?" beserta subjudulnya dengan huruf sans-serif di atas latar gelap'
thumbnailSource: 'Personal asset'
lang: ID
langInfo: EN | ID
isMultiLang: true
---

Sebagai software engineer, kadang aku ngerasa kita udah terlalu banyak mengabstraksi teknologi. Hardware dan software modern, apalagi ekosistem yang terintegrasi rapat kayak Apple, rasanya hampir kayak sulap dari sudut pandang pengguna biasa. Laptop langsung kebuka cuma karena jam tangan ada di dekatnya, file pindah antar perangkat dengan sekali tap, dan gak ada yang perlu mikirin apa yang sebenarnya terjadi di balik layar.

Dari sisi engineering, itu pencapaian yang keren banget, dan aku sendiri juga menikmati kemudahannya. Cuma aku jadi sering kepikiran soal efek sampingnya. Belakangan ini aku makin sering lihat generasi yang lebih muda kesulitan sama konsep komputer dasar yang dulu aku kira bakal jadi pengetahuan umum. Dulu aku kira istilah "iPad kids" cuma candaan soal anak-anak yang kebanyakan main layar. Sekarang aku mulai mikir, jangan-jangan itu nunjukkin kebiasaan yang lebih halus, tumbuh besar dengan sangat nyaman mengonsumsi teknologi tapi bingung begitu urusannya keluar dari alur yang udah disiapin.

Tumbuh di tengah teknologi gak otomatis bikin orang paham cara kerjanya.

## Screenshot dari sebuah dokumen

Beberapa waktu lalu, ada anak SMP yang ngirim tugasnya ke aku buat diprint. Bukannya file dokumen, yang dia kirim malah screenshot dari preview Scribd.

Obrolannya kurang lebih begini:

> "Ini beneran mau diprint?"
>
> "Iya."
>
> "Tau kan nanti hasilnya bakal buram soalnya ini foto?"
>
> "Iya, gak apa-apa."

Gak tau cara nyiapin file buat diprint itu wajar, namanya juga belum belajar. Yang bikin aku kecewa adalah setelah tau hasilnya bakal buram pun, dia kelihatan santai aja ngebiarin hasilnya begitu.

Daripada langsung ngeprint, aku minta dia benerin dulu cara nyiapin tugasnya:

> "Aku gak peduli kamu ngerjain tugasnya gimana, tapi tolong belajar cara ngeprint tugas yang bener. Bisa download dulu dari Scribd, atau tulis ulang di Word, atau Google Docs juga boleh. Bebas."

Aku gak ada niat maksa dia pakai aplikasi tertentu. Aku cuma pengen dia sadar kalau ada cara buat dapet hasil yang lebih bagus, dan kualitas hasil itu penting.

Kalau dipikir lagi, ada beberapa kebiasaan yang numpuk di satu momen itu. Tau bedanya screenshot sama dokumen itu literasi teknis dasar. Sadar kalau halaman preview itu jalan buntu lalu nyari cara lain buat mindahin teksnya ke kertas itu problem-solving. Peduli sama hasil akhir dan mau benerin setelah dikasih tau kekurangannya itu kesadaran soal kualitas.

Aku gak tau kenapa awalnya dia milih screenshot, dan satu obrolan jelas gak bisa dipakai buat menilai satu generasi. Tapi kejadian itu kebawa terus di kepalaku karena pola yang mirip sering muncul di tempat lain.

## Waktu software gratis ketemu kebiasaan app store

Versi lain dari hal yang sama sering aku lihat di media sosial tiap orang nyari software gratis. Ada yang rekomendasiin proyek open-source lalu ngasih link ke halaman GitHub Releases, dan gak lama biasanya muncul komentar kayak begini:

> "Gak ketemu nih."
>
> "Langsung kasih exe-nya aja dong."

Jujur aja, tampilan GitHub memang bisa bikin bingung kalau kamu gak biasa ngoding. Installer yang ramah pengguna itu jelas berguna, dan gak ada yang salah sama pemula yang nanya file mana yang cocok buat komputernya. Software open-source juga bisa bersifat komersial, didanai perusahaan yang memang nyiapin distribusi rapi dan layanan bantuan.

Yang terasa ironis adalah nyari software gratis yang dirawat satu developer di waktu luangnya, lalu berharap pengalaman sekali klik dan bantuan instan kayak di app store komersial. Lisensi open-source ngasih kebebasan buat pakai, lihat, dan ubah kodenya. Lisensi itu gak menjanjikan bantuan pribadi gratis atau kemasan sekelas produk komersial.

Padahal ada hal berguna di balik sedikit kerepotan itu. Download aplikasi dari GitHub Releases bikin orang non-programmer kenalan sama versi software, catatan rilis, bedanya source code sama file eksekusi, kecocokan sistem operasi dan arsitektur CPU, sampai cara buka file arsip. Nanya soal istilah yang belum dikenal itu wajar banget. Berharap relawan membereskan semua kerepotan biar kamu gak perlu belajar sama sekali, itu cerita lain.

## Abstraksi dan ketertutupan itu beda

Sebagai developer, aku sendiri bergantung sama abstraksi tiap hari. Pas nulis TypeScript atau Go, aku hampir gak pernah mikirin kernel call atau halaman memori. Gak ada orang yang harus paham cara kerja driver printer cuma buat ngeprint PR.

Garis yang penting buatku ada di antara abstraksi dan ketertutupan. Abstraksi yang baik menyembunyikan detail yang gak perlu sambil tetap ngasih ruang buat orang ngebentuk gambaran mental yang berguna, cukup buat ngecek, nyari masalah, dan beradaptasi pas ada yang meleset dari rencana. Sistem yang serba tertutup cuma ngajarin tombol mana yang harus ditekan tanpa pernah nunjukkin apa yang tombol itu lakukan. Semuanya lancar sampai kamu butuh sesuatu di luar jalur yang udah ditentukan.

Aku gak mikir teknologi lama lebih bagus cuma karena dulu lebih susah dipakai. Berantem sama driver rusak itu nyebelin, dan UX yang jelek jelas bukan metode belajar. UX yang baik menghemat banyak waktu. Yang aku khawatirkan adalah kemudahan pelan-pelan berubah jadi ketertutupan, tanpa kita sadar apa yang ikut hilang bareng gesekan itu.

## Yang dulu dipelajari tanpa sengaja

Pengguna komputer generasi sebelumnya gak otomatis lebih pintar. Aktivitas sehari-hari aja yang dulu maksa mereka bersentuhan sama cara kerja mesinnya: milih folder, ngenalin ekstensi file, bedain penyimpanan lokal sama penyimpanan online, bedain format dokumen sama gambar, bongkar installer, baca pesan error, sampai nyari dokumentasi pas ada yang rusak.

Alur kerja modern udah merapikan hampir semua momen itu. File ngumpet di dalam aplikasi, sinkronisasi cloud bikin lokasi data jadi samar, dan update jalan sendiri diam-diam. Dari sisi kenyamanan itu jelas kemajuan, tapi pelan-pelan menghilangkan proses belajar gak sengaja yang dulu sepaket sama pakai komputer.

Lancar main HP itu baru keakraban digital. Paham gimana file, format, dan sistem bekerja itu literasi teknologi. Kalau pemakaian sehari-hari udah gak lagi ngajarin konsep-konsep itu secara gak sengaja, mungkin kita memang harus mulai ngajarin dengan sengaja.

## Menyerahkan langkah-langkahnya ke AI agent

AI agent nambahin satu lapisan lagi di atas semua ini. Dari dekade ke dekade, cara kita pakai komputer bergeser makin jauh dari mekanisme di bawahnya. Dari ngetik perintah di terminal, pindah ke geser objek di antarmuka grafis, lalu milih aksi terbatas di aplikasi HP, dan sekarang cukup jelasin hasil yang dimau ke agent.

Balik lagi ke tugas Scribd tadi. Sebentar lagi, seorang siswa bisa aja tinggal nyuruh agent nyiapin dan ngeprint dokumennya. Hasil cetaknya bakal tajam, tapi dia gak pernah belajar apa itu format dokumen, tata letak halaman, atau resolusi gambar.

Risiko yang sama juga aku lihat di dunia software engineering. Developer sekarang bisa minta agent bikin aplikasi yang jalan tanpa beneran paham sistem di bawahnya. Pas semuanya mulus, kecepatannya kerasa luar biasa. Tapi pas ada bug halus yang muncul, di situ baru ketahuan seberapa banyak bagian sistem yang sebenarnya bisa kita nalar.

Delegasi memisahkan empat kemampuan yang berbeda: mengerjakan tugas, mendelegasikannya, memahaminya, dan menilai apakah hasilnya bener. Bisa mendelegasikan gak otomatis bikin kita bisa mengevaluasi. Begitu kita berhenti nyentuh langkah-langkah dasarnya, nemuin kesalahan kecil jadi jauh lebih susah.

AI gak otomatis buruk buat belajar. Kalau dipakai kayak tutor sabar yang ngejelasin konsep dan jawab pertanyaan lanjutan, AI malah bisa bikin teknologi jauh lebih gampang dipahami. Tapi kalau dipakai cuma buat lewatin prosesnya, jarak antara orang yang bisa memeriksa hasil dan orang yang cuma terima beres bisa makin lebar.

## Mengajar demi kemandirian

Semua ini bukan alasan buat bikin teknologi jadi ribet lagi. Yang perlu mengejar ketertinggalan adalah cara kita mengajar.

Daripada cuma ngajarin urutan klik di satu aplikasi tertentu, atau nganggap anak muda udah pasti paham karena tumbuh bareng layar, pendidikan sebaiknya fokus ke konsep yang kepake lintas alat: file dan format, beda penyimpanan lokal sama cloud, baca pesan error, troubleshooting, ngecek ulang hasil, dan peduli sama kualitas. Ngasih ruang buat penasaran dan coba-coba kecil bantu orang tetap tenang pas tampilannya berubah.

Gak semua orang harus jadi software engineer. Literasi teknologi penting buat kerjaan masa depan, dan sama pentingnya buat kemandirian. Di dunia yang urusan sehari-harinya makin bergantung sama sistem digital, orang butuh pemahaman yang cukup buat bergerak di luar alur yang biasa mereka pakai dan tetap punya kendali atas alat yang mereka andalkan.

Aku tetap pengen kita terus bikin teknologi yang gak mewajibkan orang paham cara kerjanya dulu baru bisa dipakai, sambil mastiin mereka tetap punya ruang dan bekal buat memahaminya saat dibutuhkan. Mungkin kita sebenarnya gak terlalu banyak mengabstraksi teknologi. Mungkin kita cuma belum menyesuaikan cara mengajar dengan dunia yang gak lagi mensyaratkan pemahaman buat sekadar memakai alat.
