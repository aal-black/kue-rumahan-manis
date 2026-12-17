
// Mengambil data keranjang
const kunciKeranjang = "keranjangKue";

let keranjang = JSON.parse(
    localStorage.getItem(kunciKeranjang) || "[]"
);

// Menyimpan keranjang
function simpanKeranjang() {
    localStorage.setItem(
        kunciKeranjang,
        JSON.stringify(keranjang)
    );
}

// Format harga Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}

// Menambahkan produk ke keranjang
function tambahkeranjang(nama, harga) {

    let barang = keranjang.find(
        item => item.nama === nama
    );

    if (barang) {
        barang.jumlah++;
    } else {
        keranjang.push({
            nama: nama,
            harga: harga,
            jumlah: 1
        });
    }

    simpanKeranjang();

    alert(nama + " berhasil ditambahkan!");

}

// Menampilkan isi keranjang
function tampilkanKeranjang() {

    let tempatKeranjang =
        document.getElementById("isi-keranjang");

    if (!tempatKeranjang) return;

    tempatKeranjang.innerHTML = "";

    let subtotal = 0;

    if (keranjang.length === 0) {
        tempatKeranjang.innerHTML =
            "<p>Keranjang masih kosong.</p>";
    }

    keranjang.forEach((item, index) => {

        let jumlahHarga = item.harga * item.jumlah;

        subtotal += jumlahHarga;

        tempatKeranjang.innerHTML += `
            <div class="item-keranjang">

                <h3>${item.nama}</h3>

                <p>Harga: ${formatRupiah(item.harga)}</p>

                <p>
                    Jumlah:
                    <button onclick="ubahJumlah(${index}, -1)">-</button>

                    ${item.jumlah}

                    <button onclick="ubahJumlah(${index}, 1)">+</button>
                </p>

                <p>Subtotal: ${formatRupiah(jumlahHarga)}</p>

                <button onclick="hapusProduk(${index})">
                    Hapus
                </button>

            </div>
        `;
    });

    // Menghitung diskon
    let persentaseDiskon = 0;

    if (subtotal >= 150000) {
        persentaseDiskon = 5;
    } else if (subtotal >= 100000) {
        persentaseDiskon = 3;
    } else if (subtotal >= 50000) {
        persentaseDiskon = 2;
    }

    let diskon = subtotal * persentaseDiskon / 100;

    let total = subtotal - diskon;

    document.getElementById("subtotal").innerText =
        "Subtotal: " + formatRupiah(subtotal);

    document.getElementById("diskon").innerText =
        "Diskon (" + persentaseDiskon + "%): " +
        formatRupiah(diskon);

    document.getElementById("total-belanja").innerText =
        "Total Pembayaran: " + formatRupiah(total);
}

// Mengubah jumlah produk
function ubahJumlah(index, perubahan) {

    keranjang[index].jumlah += perubahan;

    if (keranjang[index].jumlah <= 0) {
        keranjang.splice(index, 1);
    }

    simpanKeranjang();

    tampilkanKeranjang();
}

// Menghapus produk
function hapusProduk(index) {

    keranjang.splice(index, 1);

    simpanKeranjang();

    tampilkanKeranjang();
}

// Memesan melalui WhatsApp
function pesanSekarang() {

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let pesan = "Halo, saya ingin memesan:\n\n";

    let subtotal = 0;

    keranjang.forEach(item => {

        let harga = item.harga * item.jumlah;

        subtotal += harga;

        pesan += item.nama + "\n";
        pesan += "Jumlah: " + item.jumlah + "\n";
        pesan += "Harga: " + formatRupiah(harga) + "\n\n";
    });

    let diskon = 0;

    if (subtotal >= 150000) {
        diskon = subtotal * 5 / 100;
    } else if (subtotal >= 100000) {
        diskon = subtotal * 3 / 100;
    } else if (subtotal >= 50000) {
        diskon = subtotal * 2 / 100;
    }

    let total = subtotal - diskon;

    pesan += "Subtotal: " + formatRupiah(subtotal) + "\n";
    pesan += "Diskon: " + formatRupiah(diskon) + "\n";
    pesan += "Total: " + formatRupiah(total);

    window.open(
        "https://wa.me/6281234567890?text=" +
        encodeURIComponent(pesan),
        "_blank"
    );
}

// Menampilkan keranjang saat halaman dibuka
document.addEventListener("DOMContentLoaded", function() {
    tampilkanKeranjang();
});


function cetakStruk() {

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let subtotal = 0;

    let daftarProduk = "";

    keranjang.forEach(item => {

        let jumlahHarga = item.harga * item.jumlah;

        subtotal += jumlahHarga;

        daftarProduk += `
            <tr>
                <td>${item.nama}</td>
                <td>${item.jumlah}</td>
                <td>${formatRupiah(item.harga)}</td>
                <td>${formatRupiah(jumlahHarga)}</td>
            </tr>
        `;
    });

    // Menghitung diskon
    let diskon = 0;

    if (subtotal >= 150000) {
        diskon = subtotal * 5 / 100;
    } else if (subtotal >= 100000) {
        diskon = subtotal * 3 / 100;
    } else if (subtotal >= 50000) {
        diskon = subtotal * 2 / 100;
    }

    let total = subtotal - diskon;

    let tanggal = new Date().toLocaleString("id-ID");

    // Membuka halaman struk
    let jendela = window.open("", "_blank");

    if (!jendela) {
        alert("Izinkan pop-up untuk mencetak struk!");
        return;
    }

    jendela.document.write(`
        <html>
        <head>
            <title>Struk Pembelian</title>

            <style>
                body {
                    font-family: Arial;
                    padding: 25px;
                }

                h2, p {
                    text-align: center;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 8px;
                    text-align: left;
                }

                .total {
                    text-align: right;
                    margin-top: 20px;
                }

                @media print {
                    button {
                        display: none;
                    }
                }
            </style>
        </head>

        <body>

            <h2>KUE RUMAHAN MANIS</h2>

            <p>Struk Pembelian</p>
            <p>Kuala Pembuang, Kalimantan Tengah</p>

            <hr>

            <p>Tanggal: ${tanggal}</p>

            <table>
                <tr>
                    <th>Produk</th>
                    <th>Jumlah</th>
                    <th>Harga</th>
                    <th>Subtotal</th>
                </tr>

                ${daftarProduk}

            </table>

            <div class="total">
                <p>Subtotal: ${formatRupiah(subtotal)}</p>

                <p>Diskon: ${formatRupiah(diskon)}</p>

                <h3>Total: ${formatRupiah(total)}</h3>
            </div>

            <hr>

            <p>Terima kasih telah berbelanja!</p>

            <button onclick="window.print()">
                Cetak Struk
            </button>

        </body>
        </html>
    `);

    jendela.document.close();
}
