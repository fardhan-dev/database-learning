// ==================================================
// DATABASE LEARNING - JAVASCRIPT LENGKAP
// KELAS XI RPL
// ==================================================

// ==================================================
// 1. DATA MATERI PEMBELAJARAN
// ==================================================

const materi = [
    {
        judul: "Pengenalan Database",
        ringkasan: "Pengertian, fungsi, tujuan, dan manfaat database.",
        isi: `
            <h3>Pengertian Database</h3>
            <p>Database atau basis data adalah kumpulan data yang disimpan secara terstruktur sehingga mudah diakses, dikelola, dan diperbarui.</p>
            <h3>Fungsi Database</h3>
            <ul>
                <li>Menyimpan data secara terorganisir.</li>
                <li>Mempermudah pencarian informasi.</li>
                <li>Mengurangi duplikasi data.</li>
                <li>Menjaga keamanan dan konsistensi data.</li>
            </ul>
            <h3>Tujuan Database</h3>
            <p>Tujuan database adalah mengelola data agar dapat digunakan secara cepat, tepat, dan efisien.</p>
            <h3>Contoh Database</h3>
            <p>Database sekolah, database perpustakaan, database toko, dan database rumah sakit.</p>
        `
    },
    {
        judul: "Database Management System (DBMS)",
        ringkasan: "Mengenal perangkat lunak untuk mengelola database.",
        isi: `
            <h3>Pengertian DBMS</h3>
            <p>DBMS adalah perangkat lunak yang digunakan untuk membuat, mengelola, mengubah, dan mengakses database.</p>
            <h3>Fungsi DBMS</h3>
            <ul>
                <li>Membuat database dan tabel.</li>
                <li>Menyimpan dan mengolah data.</li>
                <li>Mengatur hak akses pengguna.</li>
                <li>Melakukan backup dan pemulihan data.</li>
            </ul>
            <h3>Contoh DBMS</h3>
            <ul>
                <li>MySQL</li>
                <li>PostgreSQL</li>
                <li>Oracle Database</li>
                <li>Microsoft SQL Server</li>
                <li>SQLite</li>
            </ul>
        `
    },
    {
        judul: "Tabel, Field, dan Record",
        ringkasan: "Memahami struktur dasar penyimpanan data dalam database.",
        isi: `
            <h3>Tabel</h3>
            <p>Tabel adalah tempat untuk menyimpan kumpulan data yang disusun dalam baris dan kolom.</p>
            <h3>Field</h3>
            <p>Field adalah kolom yang menunjukkan jenis informasi, misalnya nama, alamat, atau kelas.</p>
            <h3>Record</h3>
            <p>Record adalah satu baris data yang berisi kumpulan nilai dari beberapa field.</p>
            <h3>Contoh Tabel Siswa</h3>
            <table>
                <tr><th>ID</th><th>Nama</th><th>Kelas</th></tr>
                <tr><td>1</td><td>Andi</td><td>XI RPL</td></tr>
                <tr><td>2</td><td>Budi</td><td>XI RPL</td></tr>
                <tr><td>3</td><td>Citra</td><td>XI TKJ</td></tr>
            </table>
            <p>Kolom ID, Nama, dan Kelas disebut field. Setiap baris siswa disebut record.</p>
        `
    },
    {
        judul: "Tipe Data Database",
        ringkasan: "Mengenal jenis tipe data yang digunakan dalam tabel database.",
        isi: `
            <h3>Pengertian Tipe Data</h3>
            <p>Tipe data adalah jenis nilai yang dapat disimpan dalam suatu field pada database.</p>
            <h3>Jenis Tipe Data</h3>
            <table>
                <tr><th>Tipe Data</th><th>Fungsi</th></tr>
                <tr><td>INT</td><td>Menyimpan bilangan bulat.</td></tr>
                <tr><td>VARCHAR</td><td>Menyimpan teks dengan panjang tertentu.</td></tr>
                <tr><td>TEXT</td><td>Menyimpan teks panjang.</td></tr>
                <tr><td>DATE</td><td>Menyimpan tanggal.</td></tr>
                <tr><td>DECIMAL</td><td>Menyimpan angka desimal.</td></tr>
                <tr><td>BOOLEAN</td><td>Menyimpan nilai benar atau salah.</td></tr>
            </table>
            <h3>Contoh</h3>
            <pre>id INT
nama VARCHAR(100)
tanggal_lahir DATE
nilai DECIMAL(5,2)</pre>
        `
    },
    {
        judul: "Primary Key dan Foreign Key",
        ringkasan: "Memahami kunci utama dan kunci penghubung antar tabel.",
        isi: `
            <h3>Primary Key</h3>
            <p>Primary Key adalah field yang digunakan untuk mengidentifikasi setiap record secara unik. Nilainya tidak boleh duplikat dan tidak boleh NULL.</p>
            <h3>Foreign Key</h3>
            <p>Foreign Key adalah field yang menghubungkan suatu tabel dengan tabel lain melalui kunci yang sesuai.</p>
            <h3>Contoh</h3>
            <p>Tabel siswa memiliki id_siswa sebagai Primary Key. Tabel nilai dapat menggunakan id_siswa sebagai Foreign Key.</p>
            <pre>Tabel Siswa
id_siswa (Primary Key)
nama

Tabel Nilai
id_nilai (Primary Key)
id_siswa (Foreign Key)
nilai</pre>
            <h3>Perbedaan</h3>
            <ul>
                <li>Primary Key mengidentifikasi record secara unik.</li>
                <li>Foreign Key menghubungkan data antar tabel.</li>
            </ul>
        `
    },
    {
        judul: "Relasi Database",
        ringkasan: "Mempelajari hubungan antara tabel dalam database.",
        isi: `
            <h3>Pengertian Relasi</h3>
            <p>Relasi database adalah hubungan antara dua tabel atau lebih berdasarkan field yang saling berkaitan.</p>
            <h3>Jenis Relasi</h3>
            <ul>
                <li><b>One to One:</b> Satu data berhubungan dengan satu data lainnya.</li>
                <li><b>One to Many:</b> Satu data berhubungan dengan banyak data.</li>
                <li><b>Many to Many:</b> Banyak data berhubungan dengan banyak data lainnya.</li>
            </ul>
            <h3>Contoh</h3>
            <p>Satu kelas dapat memiliki banyak siswa. Hubungan tersebut merupakan One to Many.</p>
            <h3>Manfaat Relasi</h3>
            <p>Mengurangi pengulangan data dan membuat struktur database lebih terorganisir.</p>
        `
    },
    {
        judul: "Entity Relationship Diagram (ERD)",
        ringkasan: "Mengenal diagram untuk merancang hubungan antar entitas.",
        isi: `
            <h3>Pengertian ERD</h3>
            <p>Entity Relationship Diagram atau ERD adalah diagram yang digunakan untuk menggambarkan struktur data dan hubungan antar entitas dalam database.</p>
            <h3>Komponen ERD</h3>
            <ul>
                <li><b>Entitas:</b> Objek yang datanya disimpan, seperti Siswa.</li>
                <li><b>Atribut:</b> Karakteristik entitas, seperti nama dan alamat.</li>
                <li><b>Relasi:</b> Hubungan antar entitas.</li>
                <li><b>Kardinalitas:</b> Menunjukkan jumlah hubungan antar entitas.</li>
            </ul>
            <h3>Contoh</h3>
            <pre>SISWA
- id_siswa
- nama
- kelas

NILAI
- id_nilai
- id_siswa
- nilai</pre>
            <p>ERD membantu pengembang memahami rancangan database sebelum membuat tabel.</p>
        `
    },
    {
        judul: "Pengenalan SQL",
        ringkasan: "Mengenal Structured Query Language untuk mengelola database.",
        isi: `
            <h3>Pengertian SQL</h3>
            <p>SQL atau Structured Query Language adalah bahasa yang digunakan untuk mengelola dan mengakses database relasional.</p>
            <h3>Fungsi SQL</h3>
            <ul>
                <li>Membuat database dan tabel.</li>
                <li>Menambahkan data.</li>
                <li>Menampilkan data.</li>
                <li>Mengubah dan menghapus data.</li>
            </ul>
            <h3>Kelompok Perintah SQL</h3>
            <ul>
                <li><b>DDL:</b> Mengatur struktur database.</li>
                <li><b>DML:</b> Mengelola isi data.</li>
                <li><b>DQL:</b> Mengambil atau menampilkan data.</li>
                <li><b>DCL:</b> Mengatur hak akses.</li>
                <li><b>TCL:</b> Mengatur transaksi.</li>
            </ul>
        `
    },
    {
        judul: "Perintah Dasar SQL",
        ringkasan: "Mempelajari SELECT, INSERT, UPDATE, DELETE, dan perintah lainnya.",
        isi: `
            <h3>1. SELECT</h3>
            <p>Digunakan untuk menampilkan data.</p>
            <pre>SELECT * FROM siswa;</pre>
            <h3>2. INSERT</h3>
            <p>Digunakan untuk menambahkan data.</p>
            <pre>INSERT INTO siswa
(id, nama, kelas)
VALUES
(5, 'Rina', 'XI RPL');</pre>
            <h3>3. UPDATE</h3>
            <p>Digunakan untuk memperbarui data.</p>
            <pre>UPDATE siswa
SET nama = 'Rina Putri'
WHERE id = 5;</pre>
            <h3>4. DELETE</h3>
            <p>Digunakan untuk menghapus data.</p>
            <pre>DELETE FROM siswa
WHERE id = 5;</pre>
            <h3>5. CREATE TABLE</h3>
            <p>Digunakan untuk membuat tabel.</p>
            <pre>CREATE TABLE siswa (
id INT PRIMARY KEY,
nama VARCHAR(100),
kelas VARCHAR(20)
);</pre>
        `
    },
    {
        judul: "Normalisasi Database",
        ringkasan: "Memahami proses menyusun database agar lebih efisien.",
        isi: `
            <h3>Pengertian Normalisasi</h3>
            <p>Normalisasi adalah proses mengatur struktur tabel agar mengurangi duplikasi data dan menjaga konsistensi.</p>
            <h3>Tujuan Normalisasi</h3>
            <ul>
                <li>Mengurangi pengulangan data.</li>
                <li>Mencegah masalah saat menambah atau mengubah data.</li>
                <li>Membuat database lebih terstruktur.</li>
            </ul>
            <h3>Bentuk Normalisasi</h3>
            <ul>
                <li><b>1NF:</b> Setiap kolom berisi nilai tunggal dan tidak ada kelompok data berulang.</li>
                <li><b>2NF:</b> Sudah 1NF dan setiap atribut non-kunci bergantung penuh pada seluruh primary key.</li>
                <li><b>3NF:</b> Sudah 2NF dan tidak memiliki ketergantungan transitif pada atribut non-kunci.</li>
            </ul>
        `
    },
    {
        judul: "Praktik Database Siswa",
        ringkasan: "Menerapkan konsep database melalui contoh pengelolaan data siswa.",
        isi: `
            <h3>Tujuan Praktik</h3>
            <p>Memahami cara membuat dan mengelola tabel siswa menggunakan perintah SQL.</p>
            <h3>Langkah 1: Membuat Database</h3>
            <pre>CREATE DATABASE sekolah;</pre>
            <h3>Langkah 2: Menggunakan Database</h3>
            <pre>USE sekolah;</pre>
            <h3>Langkah 3: Membuat Tabel</h3>
            <pre>CREATE TABLE siswa (
id INT PRIMARY KEY,
nama VARCHAR(100),
kelas VARCHAR(20),
jurusan VARCHAR(50)
);</pre>
            <h3>Langkah 4: Menambahkan Data</h3>
            <pre>INSERT INTO siswa
VALUES (1, 'Andi', 'XI', 'RPL');</pre>
            <h3>Langkah 5: Menampilkan Data</h3>
            <pre>SELECT * FROM siswa;</pre>
            <p>Dengan praktik ini, siswa dapat memahami alur dasar pengelolaan database.</p>
        `
    }
];

// ==================================================
// 2. MENGAMBIL ELEMEN HTML
// ==================================================

const ambilElemen = id => document.getElementById(id);

const container = ambilElemen("materiContainer");
const searchInput = ambilElemen("searchInput");
const detailMateri = ambilElemen("detailMateri");
const detailContent = ambilElemen("detailContent");
const backButton = ambilElemen("backButton");

// ==================================================
// 3. PENYIMPANAN DATA
// ==================================================

function ambilData(key, nilaiDefault) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? nilaiDefault;
    } catch (error) {
        return nilaiDefault;
    }
}

// ==================================================
// 4. PROGRESS BELAJAR
// ==================================================

let materiSelesai = new Set(
    ambilData("materiSelesai", [])
);

function simpanProgress() {
    localStorage.setItem(
        "materiSelesai",
        JSON.stringify([...materiSelesai])
    );
}

function tampilkanProgress() {
    const total = materi.length;
    const selesai = materiSelesai.size;
    const persen = Math.round((selesai / total) * 100);

    ambilElemen("progressPercent").textContent = persen + "%";
    ambilElemen("progressFill").style.width = persen + "%";
    ambilElemen("progressCount").textContent =
        `${selesai} dari ${total} materi selesai`;
}

// ==================================================
// 5. DATABASE SISWA SIMULASI
// ==================================================

const dataAwalSiswa = [
    { id: 1, nama: "Andi", kelas: "XI RPL", jurusan: "RPL" },
    { id: 2, nama: "Budi", kelas: "XI RPL", jurusan: "RPL" },
    { id: 3, nama: "Citra", kelas: "XI TKJ", jurusan: "TKJ" },
    { id: 4, nama: "Dina", kelas: "XI RPL", jurusan: "RPL" }
];

let dataSiswa = ambilData(
    "databaseSiswa",
    dataAwalSiswa.map(siswa => ({ ...siswa }))
);

function simpanDataSiswa() {
    localStorage.setItem(
        "databaseSiswa",
        JSON.stringify(dataSiswa)
    );
}

// ==================================================
// 6. DASHBOARD STATISTIK
// ==================================================

let nilaiTerbaik = Number(
    localStorage.getItem("nilaiTerbaikKuis") || 0
);

function tampilkanDashboard() {
    ambilElemen("statsMaterials").textContent = materi.length;
    ambilElemen("statsCompleted").textContent = materiSelesai.size;
    ambilElemen("statsStudents").textContent = dataSiswa.length;
    ambilElemen("statsQuiz").textContent = nilaiTerbaik;
}

// ==================================================
// 7. MENAMPILKAN DAFTAR MATERI
// ==================================================

function tampilkanMateri(data) {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML =
            '<p class="no-result">Materi tidak ditemukan.</p>';
        return;
    }

    data.forEach(item => {
        const index = materi.indexOf(item);

        const card = document.createElement("div");
        card.className = "card";

        const judul = document.createElement("h3");
        judul.textContent =
            `${String(index + 1).padStart(2, "0")}. ${item.judul}`;

        const ringkasan = document.createElement("p");
        ringkasan.textContent = item.ringkasan;

        const tombol = document.createElement("button");
        tombol.textContent = "Pelajari Selengkapnya →";
        tombol.addEventListener("click", () => bukaMateri(index));

        card.append(judul, ringkasan, tombol);
        container.appendChild(card);
    });
}

// ==================================================
// 8. DETAIL MATERI
// ==================================================

function bukaMateri(index) {
    const item = materi[index];

    if (!item) return;

    materiSelesai.add(index);
    simpanProgress();
    tampilkanProgress();
    tampilkanDashboard();

    container.hidden = true;
    searchInput.hidden = true;
    detailMateri.hidden = false;

    detailContent.innerHTML = `
        <h2>${String(index + 1).padStart(2, "0")}. ${item.judul}</h2>
        <p>${item.ringkasan}</p>
        ${item.isi}
    `;

    detailMateri.scrollIntoView({ behavior: "smooth" });
}

backButton.addEventListener("click", () => {
    detailMateri.hidden = true;
    container.hidden = false;
    searchInput.hidden = false;

    tampilkanMateri(
        materi.filter(item =>
            item.judul.toLowerCase().includes(searchInput.value.toLowerCase()) ||
            item.ringkasan.toLowerCase().includes(searchInput.value.toLowerCase())
        )
    );

    document.getElementById("materi").scrollIntoView({
        behavior: "smooth"
    });
});

// ==================================================
// 9. PENCARIAN MATERI
// ==================================================

searchInput.addEventListener("input", () => {
    const kataKunci = searchInput.value.toLowerCase();

    const hasil = materi.filter(item =>
        item.judul.toLowerCase().includes(kataKunci) ||
        item.ringkasan.toLowerCase().includes(kataKunci)
    );

    tampilkanMateri(hasil);
});

// ==================================================
// 10. NAVIGASI HERO
// ==================================================

document.querySelectorAll("[data-target-materi]").forEach(tombol => {
    tombol.addEventListener("click", event => {
        event.preventDefault();

        const namaMateri = tombol.dataset.targetMateri;

        const index = materi.findIndex(item =>
            item.judul.toLowerCase() === namaMateri.toLowerCase()
        );

        if (index !== -1) bukaMateri(index);
    });
});

// ==================================================
// 11. KUIS DATABASE
// ==================================================

const soalKuis = [
    {
        tanya: "Apa pengertian database?",
        pilihan: [
            "Kumpulan data yang terstruktur",
            "Bahasa pemrograman",
            "Perangkat keras komputer",
            "Sistem operasi"
        ],
        jawaban: 0
    },
    {
        tanya: "Apa kepanjangan DBMS?",
        pilihan: [
            "Data Basic Management System",
            "Database Management System",
            "Digital Backup Management System",
            "Database Machine Software"
        ],
        jawaban: 1
    },
    {
        tanya: "Apa fungsi Primary Key?",
        pilihan: [
            "Menghapus tabel",
            "Mengubah tipe data",
            "Mengidentifikasi record secara unik",
            "Menghubungkan komputer"
        ],
        jawaban: 2
    },
    {
        tanya: "Perintah SQL untuk menampilkan data adalah?",
        pilihan: ["INSERT", "DELETE", "UPDATE", "SELECT"],
        jawaban: 3
    },
    {
        tanya: "Apa fungsi Foreign Key?",
        pilihan: [
            "Menghubungkan tabel",
            "Menghapus database",
            "Membuat program",
            "Mengganti nama database"
        ],
        jawaban: 0
    }
];

let nomorSoal = 0;
let skorKuis = 0;
let sudahMenjawab = false;

const quizQuestion = ambilElemen("quizQuestion");
const quizOptions = ambilElemen("quizOptions");
const quizNumber = ambilElemen("quizNumber");
const quizScore = ambilElemen("quizScore");
const quizFeedback = ambilElemen("quizFeedback");
const nextQuestion = ambilElemen("nextQuestion");
const quizProgress = ambilElemen("quizProgress");
const quizBox = ambilElemen("quizBox");
const quizResult = ambilElemen("quizResult");

function tampilkanSoal() {
    const soal = soalKuis[nomorSoal];

    sudahMenjawab = false;

    quizQuestion.textContent = soal.tanya;
    quizNumber.textContent =
        `Soal ${nomorSoal + 1} dari ${soalKuis.length}`;
    quizScore.textContent = `Skor: ${skorKuis}`;

    quizProgress.style.width =
        `${(nomorSoal / soalKuis.length) * 100}%`;

    quizFeedback.textContent = "";
    nextQuestion.disabled = true;
    quizOptions.innerHTML = "";

    soal.pilihan.forEach((pilihan, index) => {
        const tombol = document.createElement("button");

        tombol.className = "quiz-option";
        tombol.textContent =
            `${String.fromCharCode(65 + index)}. ${pilihan}`;

        tombol.addEventListener("click", () => periksaJawaban(index));

        quizOptions.appendChild(tombol);
    });

    nextQuestion.textContent =
        nomorSoal === soalKuis.length - 1
            ? "Lihat Hasil →"
            : "Soal Berikutnya →";
}

function periksaJawaban(pilihan) {
    if (sudahMenjawab) return;

    sudahMenjawab = true;

    const soal = soalKuis[nomorSoal];
    const tombol = quizOptions.querySelectorAll("button");

    tombol.forEach((btn, index) => {
        btn.disabled = true;

        if (index === soal.jawaban) {
            btn.classList.add("correct");
        }

        if (index === pilihan && pilihan !== soal.jawaban) {
            btn.classList.add("wrong");
        }
    });

    if (pilihan === soal.jawaban) {
        skorKuis += 20;
        quizFeedback.textContent = "Benar! Jawaban kamu tepat.";
        quizFeedback.style.color = "#22c55e";
    } else {
        quizFeedback.textContent =
            "Belum tepat. Perhatikan jawaban yang berwarna hijau.";
        quizFeedback.style.color = "#f87171";
    }

    quizScore.textContent = `Skor: ${skorKuis}`;
    nextQuestion.disabled = false;
}

function tampilkanHasil() {
    if (skorKuis > nilaiTerbaik) {
        nilaiTerbaik = skorKuis;
        localStorage.setItem("nilaiTerbaikKuis", nilaiTerbaik);
    }

    tampilkanDashboard();

    quizBox.hidden = true;
    quizResult.hidden = false;
    quizProgress.style.width = "100%";

    ambilElemen("finalScore").textContent = skorKuis;

    let pesan = "";

    if (skorKuis === 100) {
        pesan = "Sempurna! Kamu menguasai materi database.";
    } else if (skorKuis >= 60) {
        pesan = "Bagus! Terus tingkatkan pemahamanmu.";
    } else {
        pesan = "Tetap semangat! Coba pelajari materi lagi.";
    }

    ambilElemen("resultMessage").textContent = pesan;
}

nextQuestion.addEventListener("click", () => {
    if (!sudahMenjawab) return;

    nomorSoal++;

    if (nomorSoal < soalKuis.length) {
        tampilkanSoal();
    } else {
        tampilkanHasil();
    }
});

ambilElemen("retryQuiz").addEventListener("click", () => {
    nomorSoal = 0;
    skorKuis = 0;

    quizResult.hidden = true;
    quizBox.hidden = false;

    tampilkanSoal();
});

// ==================================================
// 12. SQL PLAYGROUND
// ==================================================

function pecahNilaiSQL(teks) {
    const hasil = teks.match(/'[^']*'|"[^"]*"|[^,]+/g);

    if (!hasil) return [];

    return hasil.map(nilai => {
        nilai = nilai.trim();

        if (
            (nilai.startsWith("'") && nilai.endsWith("'")) ||
            (nilai.startsWith('"') && nilai.endsWith('"'))
        ) {
            return nilai.slice(1, -1);
        }

        return nilai;
    });
}

const sqlInput = ambilElemen("sqlInput");
const sqlResult = ambilElemen("sqlResult");
const sqlStatus = ambilElemen("sqlStatus");

function tampilkanBerhasil(hasil) {
    sqlResult.textContent = hasil;
    sqlStatus.textContent = "✓ Berhasil";
    sqlStatus.style.color = "#22c55e";
}

function tampilkanError(pesan) {
    sqlResult.textContent = pesan;
    sqlStatus.textContent = "✕ Error";
    sqlStatus.style.color = "#f87171";
}

function jalankanSQL() {
    const sql = sqlInput.value.trim()
        .replace(/;$/, "")
        .replace(/\s+/g, " ");

    if (!sql) {
        tampilkanError("Masukkan perintah SQL terlebih dahulu.");
        return;
    }

    // SELECT
    const selectMatch = sql.match(
        /^SELECT\s+(.+?)\s+FROM\s+siswa$/i
    );

    if (selectMatch) {
        const kolomInput = selectMatch[1].trim();

        const kolom = kolomInput === "*"
            ? ["id", "nama", "kelas", "jurusan"]
            : kolomInput.split(",").map(k => k.trim().toLowerCase());

        const kolomValid = ["id", "nama", "kelas", "jurusan"];

        if (!kolom.every(k => kolomValid.includes(k))) {
            tampilkanError("Nama kolom tidak ditemukan.");
            return;
        }

        let hasil = kolom.join("\t") + "\n";
        hasil += "-".repeat(55) + "\n";

        dataSiswa.forEach(siswa => {
            hasil += kolom.map(k => siswa[k]).join("\t") + "\n";
        });

        hasil += `\n(${dataSiswa.length} baris berhasil ditampilkan)`;

        tampilkanBerhasil(hasil);
        return;
    }

    // SHOW TABLES
    if (/^SHOW TABLES$/i.test(sql)) {
        tampilkanBerhasil(
            "Tables_in_sekolah\n-----------------\nsiswa\n\n(1 tabel ditemukan)"
        );
        return;
    }

    // DESCRIBE
    if (/^DESCRIBE\s+siswa$/i.test(sql)) {
        tampilkanBerhasil(
            "Field\t\tType\t\tKey\n" +
            "--------------------------------\n" +
            "id\t\tINT\t\tPRI\n" +
            "nama\t\tVARCHAR(100)\t-\n" +
            "kelas\t\tVARCHAR(20)\t-\n" +
            "jurusan\t\tVARCHAR(50)\t-\n\n" +
            "(4 kolom ditemukan)"
        );
        return;
    }

    // INSERT
    const insertMatch = sql.match(
        /^INSERT INTO siswa\s*\((.*?)\)\s*VALUES\s*\((.*?)\)$/i
    );

    if (insertMatch) {
        const kolom = insertMatch[1]
            .split(",")
            .map(k => k.trim().toLowerCase());

        const nilai = pecahNilaiSQL(insertMatch[2]);
        const kolomValid = ["id", "nama", "kelas", "jurusan"];

        if (
            kolom.length !== 4 ||
            nilai.length !== 4 ||
            new Set(kolom).size !== 4 ||
            !kolom.every(k => kolomValid.includes(k))
        ) {
            tampilkanError("Kolom atau jumlah nilai INSERT tidak sesuai.");
            return;
        }

        const siswaBaru = {};

        kolom.forEach((k, i) => {
            siswaBaru[k] = k === "id" ? Number(nilai[i]) : nilai[i];
        });

        if (
            !Number.isInteger(siswaBaru.id) ||
            siswaBaru.id <= 0 ||
            !siswaBaru.nama.trim() ||
            !siswaBaru.kelas.trim() ||
            !siswaBaru.jurusan.trim()
        ) {
            tampilkanError("Data siswa tidak valid.");
            return;
        }

        if (dataSiswa.some(s => s.id === siswaBaru.id)) {
            tampilkanError("ID siswa sudah digunakan.");
            return;
        }

        dataSiswa.push(siswaBaru);
        simpanDataSiswa();
        tampilkanDashboard();

        tampilkanBerhasil("1 data siswa berhasil ditambahkan!");
        return;
    }

    // UPDATE
    const updateMatch = sql.match(
        /^UPDATE siswa SET (nama|kelas|jurusan)\s*=\s*('[^']*'|"[^"]*"|[^ ]+)\s+WHERE id\s*=\s*(\d+)$/i
    );

    if (updateMatch) {
        const kolom = updateMatch[1].toLowerCase();
        const nilai = pecahNilaiSQL(updateMatch[2])[0];
        const id = Number(updateMatch[3]);

        const siswa = dataSiswa.find(s => s.id === id);

        if (!siswa) {
            tampilkanError("Siswa dengan ID tersebut tidak ditemukan.");
            return;
        }

        if (!nilai || !nilai.trim()) {
            tampilkanError("Nilai baru tidak boleh kosong.");
            return;
        }

        siswa[kolom] = nilai;

        simpanDataSiswa();
        tampilkanDashboard();

        tampilkanBerhasil("Data siswa berhasil diperbarui!");
        return;
    }

    // DELETE
    const deleteMatch = sql.match(
        /^DELETE FROM siswa WHERE id\s*=\s*(\d+)$/i
    );

    if (deleteMatch) {
        const id = Number(deleteMatch[1]);
        const index = dataSiswa.findIndex(s => s.id === id);

        if (index === -1) {
            tampilkanError("Siswa dengan ID tersebut tidak ditemukan.");
            return;
        }

        dataSiswa.splice(index, 1);

        simpanDataSiswa();
        tampilkanDashboard();

        tampilkanBerhasil("Data siswa berhasil dihapus!");
        return;
    }

    tampilkanError(
        "Perintah belum didukung. Gunakan SELECT, INSERT, UPDATE, DELETE, SHOW TABLES, atau DESCRIBE."
    );
}

ambilElemen("runSQL").addEventListener("click", jalankanSQL);

ambilElemen("resetSQL").addEventListener("click", () => {
    sqlInput.value = "";
    sqlResult.textContent = "Hasil akan muncul di sini...";
    sqlStatus.textContent = "Menunggu perintah...";
    sqlStatus.style.color = "#38bdf8";
});

document.querySelectorAll(".example-sql").forEach(tombol => {
    tombol.addEventListener("click", () => {
        sqlInput.value = tombol.dataset.sql;
        jalankanSQL();
    });
});

// ==================================================
// 13. MENJALANKAN SEMUA FITUR
// ==================================================

tampilkanMateri(materi);
tampilkanProgress();
tampilkanSoal();
tampilkanDashboard();

console.log("Database Learning berhasil dijalankan!");

// HAMBURGER MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const terbuka = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", terbuka);
        menuToggle.setAttribute(
            "aria-label",
            terbuka ? "Tutup menu" : "Buka menu"
        );
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Buka menu");
        });
    });
}
