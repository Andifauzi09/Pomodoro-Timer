const tampilanWaktu = document.getElementById("tampilanwaktu");
const choiceTimer = document.querySelectorAll(".choice-timer");
const tombolMulai = document.getElementById("tombolmulai");
const tombolBerhenti = document.getElementById("tombolberhenti");
const tombolReset = document.getElementById("tombolreset");

// State Timer
let durasiFokus = 25; // Default 25 menit jika user langsung klik Mulai
const durasiIstirahat = 5; // Bisa diubah ke 5 - 10 menit
const maksimalSiklus = 4;

let totalDetik = durasiFokus * 60;
let intervalID = null;
let mode = "fokus"; // "fokus" atau "istirahat"
let siklusSaatIni = 1; // Menghitung siklus 1 sampai 4

choiceTimer.forEach((tombol) => {
    tombol.addEventListener("click", () => {
        // Hentikan timer jika sedang berjalan saat user mengganti durasi
        hentikanInterval();
        
        durasiFokus = Number(tombol.value);
        mode = "fokus";
        siklusSaatIni = 1;
        totalDetik = durasiFokus * 60;
        perbaruiTampilan();
    });
});

function perbaruiTampilan() {
    let menit = Math.floor(totalDetik / 60);
    let detik = totalDetik % 60;

    let formatMenit = String(menit).padStart(2, "0");
    let formatDetik = String(detik).padStart(2, "0");

    // Menampilkan status mode & siklus di sebelah waktu (opsional, bisa disesuaikan dengan UI)
    const labelMode = mode === "fokus" ? `Fokus (${siklusSaatIni}/${maksimalSiklus})` : "Istirahat";
    tampilanWaktu.textContent = `${labelMode} - ${formatMenit}:${formatDetik}`;
}

function hentikanInterval() {
    if (intervalID !== null) {
        clearInterval(intervalID);
        intervalID = null;
    }
}

function gantiSesi() {
    if (mode === "fokus") {
        // Selesai fokus -> masuk waktu istirahat
        mode = "istirahat";
        totalDetik = durasiIstirahat * 60;
        perbaruiTampilan();
    } else {
        // Selesai istirahat -> cek apakah sudah 4 siklus
        if (siklusSaatIni < maksimalSiklus) {
            siklusSaatIni++;
            mode = "fokus";
            totalDetik = durasiFokus * 60;
            perbaruiTampilan();
        } else {
            // Semua 4 siklus selesai
            hentikanInterval();
            tampilanWaktu.textContent = "4 Siklus Selesai!";
            // Reset state ke awal untuk penggunaan berikutnya
            mode = "fokus";
            siklusSaatIni = 1;
        }
    }
}

tombolMulai.addEventListener("click", () => {
    if (intervalID !== null || totalDetik <= 0) return;

    intervalID = setInterval(() => {
        if (totalDetik <= 0) {
            gantiSesi(); // Otomatis beralih sesi tanpa mematikan interval
        } else {
            totalDetik--;
            perbaruiTampilan();
        }
    }, 1000);
});

tombolBerhenti.addEventListener("click", () => {
    hentikanInterval();
});

tombolReset.addEventListener("click", () => {
    hentikanInterval();
    mode = "fokus";
    siklusSaatIni = 1;
    totalDetik = durasiFokus * 60;
    perbaruiTampilan();
});

// Inisialisasi tampilan awal saat halaman dimuat
perbaruiTampilan();