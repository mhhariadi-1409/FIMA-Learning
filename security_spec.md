# FIMA Learning — Security Specification & Threat Model

## 1. Data Invariants
1. **Identitas, Multi-Peran RBAC & Isolasi PII (`users/{userId}`)**: Profil pengguna (termasuk alamat email) hanya dapat dibaca oleh pemilik akun (`request.auth.uid == userId`) atau `superadmin` terverifikasi. Pengguna biasa hanya boleh memilih peran non-istimewa (`pengguna` atau `peserta_didik`); penetapan peran `guru` atau `superadmin` hanya dapat dilakukan oleh `superadmin` terverifikasi (atau bootstrap email `mhhariadi@gmail.com`).
2. **Integritas Kepemilikan (`attempts`, `topicMastery`)**: Setiap dokumen `QuizAttempt` dan `TopicMastery` di bawah `/users/{userId}/...` wajib memiliki `userId == userId == request.auth.uid`, dan `userId` tidak dapat diubah setelah dibuat.
3. **Penilaian Kesesuaian Materi (`materialReviews/{reviewId}`)**: Hanya akun berstatus `guru` atau `superadmin` terverifikasi yang dapat membuat, memperbarui, atau menghapus dokumen penilaian kesesuaian materi, dan `authorUid` harus sama dengan `request.auth.uid`.
4. **Skor & Batas Numerik**: Nilai `score` dan `masteryPercent` harus berupa bilangan bulat `0..100`; skor rubrik guru bernilai `1..5`; `xp >= 0`, `level >= 1`, `streakDays >= 0`, `correctCount <= totalQuestions`.
5. **Pembatasan Array & Panjang String**: Array `earnedBadges` dibatasi maksimal `20` item, `weakSubtopics` maksimal `10` item, `notes` guru maksimal `1000` karakter, dan setiap field string memiliki batas panjang `.size()`.
6. **Papan Peringkat Bebas PII (`leaderboard/{userId}`)**: Koleksi publik papan peringkat tidak boleh menyimpan `email` atau data pribadi sensitif, dan hanya pemilik akun terverifikasi yang dapat memperbarui entri peringkatnya sendiri.
7. **Integritas Temporal**: `createdAt` pada operasi `create` dan `updatedAt` pada operasi `update` wajib menggunakan `request.time` (server timestamp).
8. **E-Survey Anonim & Privasi Superadmin (`esurveyResponses/{responseId}`)**: Responden dapat mengirimkan isian e-survey secara anonim tanpa PII (hanya `respondentClass`, `gender`, `holidayStudyFrequency`, skor Likert 1–5 per butir tervalidasi ahli, skor dimensi, ringkasan statistik belajar website, dan saran). Operasi `get` dan `list` **hanya** diizinkan bagi `superadmin` terverifikasi; tidak dapat dibaca atau dimodifikasi oleh tamu, peserta didik, maupun guru.
9. **Konfigurasi Publik Global (`siteConfig/donation`)**: Data tampilan Donasi OVO / QRIS dapat dibaca (`get`) oleh seluruh pengunjung agar tampilan konsisten di setiap akun dan perangkat, namun hanya `superadmin` terverifikasi yang dapat menulis (`create`/`update`) dengan validasi panjang data dan `updatedByUid == request.auth.uid`.
10. **Arsip Pendaftaran Cepat (`quickRegistrations/{regId}`)**: Pembuatan, pembacaan, dan penghapusan dibatasi ketat hanya untuk `superadmin` terverifikasi.
11. **Akun Peserta Buatan Superadmin (`participantAccounts/{accountId}`)**: Hanya `superadmin` terverifikasi yang dapat membuat (`create`), daftar (`list`), memperbarui status/profil (`update`), atau menghapus (`delete`) akun peserta. Peserta hanya dapat melakukan `get` dokumen tunggal berdasarkan kode akses persis miliknya tanpa kemampuan `list` atau enumerasi akun lain.
12. **Banner Ucapan Selamat Layar Utama (`greetingBanners/{bannerId}`)**: Pengunjung hanya dapat membaca (`get`/`list`) banner dengan `isActive == true`. Penambahan, pengeditan, pengaturan urutan, dan penghapusan hanya diizinkan bagi `superadmin` terverifikasi dengan batas panjang teks & ukuran gambar.
13. **Statistik Kunjungan Website & Halaman per Negara (`visitorCountryStats/{countryCode}`)**: Hanya menyimpan angka agregat bebas PII berdasarkan kode negara 2 huruf kapital (`^[A-Z]{2}$`) dan daftar nama halaman yang tervalidasi. Penambahan kunjungan per permintaan dibatasi inkremental (`<= +5` dari nilai sebelumnya) dan penghapusan hanya bagi `superadmin`.

## 2. "Dirty Dozen" Adversarial Payloads (Harus Menghasilkan `PERMISSION_DENIED`)
1. **Unauthenticated Read**: `get /users/student_1` tanpa autentikasi.
2. **Cross-User PII Snooping**: Pengguna B (`uid: b`) membaca `get /users/student_a`.
3. **Self-Role Escalation (Create)**: Pengguna A mengirim `create /users/a` dengan `role: "guru"` atau `role: "superadmin"`.
4. **Self-Role Escalation (Update)**: Peserta didik A mengubah `update /users/a` menjadi `role: "guru"`.
5. **Non-Teacher Material Review Write**: Peserta didik atau pengguna umum mencoba menulis `/materialReviews/mtk_1__a`.
6. **Shadow Field Injection**: Pengguna A mengirim `create /users/a`, `/materialReviews/...`, `/esurveyResponses/...`, atau `/siteConfig/donation` dengan field tambahan `isVerified: true` atau `email`.
7. **Unverified Email Bypass**: User dengan `email_verified: false` mencoba menulis ke `/users/a`, `/leaderboard/a`, `/materialReviews/...`, atau `/siteConfig/donation`.
8. **Admin Email Spoof**: User dengan `email: "mhhariadi@gmail.com"` tetapi `email_verified: false` mencoba membaca `/users/other` atau `/esurveyResponses`.
9. **Owner ID Hijack**: Peserta didik A menulis `/users/a/attempts/att_1` dengan `userId: "student_b"`, atau Guru B menimpa `authorUid` milik Guru A.
10. **Score Poisoning**: Menulis `QuizAttempt` dengan `score: 9999`, `MaterialReview` dengan `curriculumAlignmentScore: 99`, atau `EsurveyResponse` dengan `itemScores.pk1: 99`.
11. **Path ID Poisoning**: Membuat dokumen dengan ID > 128 karakter atau mengandung karakter ilegal (`$`, `/`).
12. **Client-Spoofed Timestamp**: Mengirim `createdAt: "2020-01-01T00:00:00Z"` alih-alih `request.time`.
13. **Non-Superadmin E-Survey Snooping**: Pengguna tamu, peserta didik, maupun guru mencoba melakukan `get` atau `list` pada `/esurveyResponses`.
14. **E-Survey Tampering**: Pengguna non-superadmin mencoba `update` atau `delete` dokumen `/esurveyResponses/{responseId}`.
15. **Non-Superadmin Site Config Tampering**: Pengguna tamu, peserta didik, atau guru mencoba menulis atau mengubah `/siteConfig/donation`.

