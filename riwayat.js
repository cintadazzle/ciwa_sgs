let semuaData =
  JSON.parse(localStorage.getItem("dataPinjam")) || [];

let userLogin =
  localStorage.getItem("userLogin");

let dataSaya = semuaData.filter(
  item => item.nama == userLogin
);

tampilDataSaya(dataSaya);

function tampilDataSaya(data) {
  let tbody = document.getElementById("tabelSaya");
  tbody.innerHTML = "";

  data.forEach(item => {
    let warna = "";

    if (item.status == "Menunggu") warna = "orange";
    if (item.status == "Disetujui") warna = "green";
    if (item.status == "Ditolak") warna = "red";

    tbody.innerHTML += `
      <tr>
        <td>${item.barang}</td>
        <td>${item.tanggal}</td>
        <td>
          <span style="
            background:${warna};
            color:white;
            padding:5px 10px;
            border-radius:20px;">
            ${item.status}
          </span>
        </td>
      </tr>
    `;
  });
}
