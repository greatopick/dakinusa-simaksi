/* DATA GUNUNG & KUOTA */
const dataGunung = {
    semeru: {
        nama: "Gunung Semeru",
        kuota: 200,
        kontak: "https://wa.me/628111111111"
    },
    merbabu: {
        nama: "Gunung Merbabu",
        kuota: 150,
        kontak: "https://wa.me/628222222222"
    },
    prau: {
        nama: "Gunung Prau",
        kuota: 100,
        kontak: "https://wa.me/628333333333"
    },
    rinjani: {
        nama: "Gunung Rinjani",
        kuota: 250,
        kontak: "https://wa.me/628444444444"
    }
};

/* TAMPILKAN KUOTA SAAT GUNUNG DIPILIH */
document.getElementById("gunung").addEventListener("change", function () {
    const gunung = this.value;
    const info = document.getElementById("kuotaInfo");

    info.textContent = gunung
        ? `Kuota maksimum: ${dataGunung[gunung].kuota} pendaki`
        : "";
});

/* HITUNG LAMA HARI */
function hitungHari(mulai, selesai) {
    const tglMulai = new Date(mulai);
    const tglSelesai = new Date(selesai);
    return ((tglSelesai - tglMulai) / (1000 * 60 * 60 * 24)) + 1;
}

/* UPDATE LAMA HARI OTOMATIS */
document.getElementById("tglSelesai").addEventListener("change", () => {
    const mulai = document.getElementById("tglMulai").value;
    const selesai = document.getElementById("tglSelesai").value;

    if (mulai && selesai && selesai >= mulai) {
        document.getElementById("lamaHari").value =
            hitungHari(mulai, selesai) + " hari";
    }
});

/* PROSES BOOKING */
function booking() {
    const gunung = document.getElementById("gunung").value;
    const mulai = document.getElementById("tglMulai").value;
    const selesai = document.getElementById("tglSelesai").value;
    const jumlah = parseInt(document.getElementById("jumlah").value);
    const hasil = document.getElementById("hasil");

    if (!gunung || !mulai || !selesai || !jumlah) {
        alert("Lengkapi semua data!");
        return;
    }

    if (selesai < mulai) {
        alert("Tanggal selesai tidak valid!");
        return;
    }

    if (jumlah > dataGunung[gunung].kuota) {
        alert("Jumlah pendaki melebihi kuota!");
        return;
    }

    const lama = hitungHari(mulai, selesai);
    const g = dataGunung[gunung];

    hasil.innerHTML = `
        <h3>📌 Ringkasan Booking</h3>
        <p><b>Gunung:</b> ${g.nama}</p>
        <p><b>Tanggal:</b> ${mulai} s/d ${selesai}</p>
        <p><b>Lama Pendakian:</b> ${lama} hari</p>
        <p><b>Jumlah Pendaki:</b> ${jumlah} orang</p>
        <a href="${g.kontak}" target="_blank">
            <button>Hubungi Petugas SIMAKSI</button>
        </a>
    `;

    document.getElementById("actionButtons").style.display = "flex";
}

/* KEMBALI KE FORM AWAL */
function kembali() {
    document.getElementById("gunung").value = "";
    document.getElementById("tglMulai").value = "";
    document.getElementById("tglSelesai").value = "";
    document.getElementById("lamaHari").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("kuotaInfo").textContent = "";
    document.getElementById("hasil").innerHTML = "";
    document.getElementById("actionButtons").style.display = "none";
}
