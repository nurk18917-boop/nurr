let dataAbsensi = JSON.parse(localStorage.getItem("absensi")) || [];

function renderTable() {
    const tbody = document.querySelector("#tabel tbody");
    tbody.innerHTML = "";

    dataAbsensi.forEach((item, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.status}</td>
                <td>${item.waktu}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function tambahAbsensi() {
    const nama = document.getElementById("nama").value;
    const status = document.getElementById("status").value;

    if (nama.trim() === "") {
        alert("Nama tidak boleh kosong!");
        return;
    }

    const waktu = new Date().toLocaleString("id-ID");

    dataAbsensi.push({ nama, status, waktu });

    localStorage.setItem("absensi", JSON.stringify(dataAbsensi));

    renderTable();

    document.getElementById("nama").value = "";
}

renderTable();
