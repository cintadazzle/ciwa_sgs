let editRow = null;

// SIMPAN / UPDATE
function simpanData(){

  let nama = document.getElementById("nama").value;
  let barang = document.getElementById("barang").value;
  let kondisi = document.getElementById("kondisi").value;

  if(nama=="" || barang=="" || kondisi==""){
    alert("Data belum lengkap!");
    return;
  }

  let tgl = new Date()
    .toLocaleDateString("id-ID");

  let table = document
    .getElementById("tableBody");

  // MODE EDIT
  if(editRow){

    editRow.cells[0].innerText = nama;
    editRow.cells[1].innerText = barang;
    editRow.cells[2].innerText = kondisi;

    editRow = null;
    document.getElementById("btnSimpan")
      .innerText="Simpan Data";

  }else{

    let row = table.insertRow();

    row.innerHTML=`
      <td>${nama}</td>
      <td>${barang}</td>
      <td>${kondisi}</td>
      <td>${tgl}</td>
      <td>
        <button class="btn-edit"
          onclick="editData(this)">
          Edit
        </button>
        <button class="btn-hapus"
          onclick="hapusData(this)">
          Hapus
        </button>
      </td>
    `;
  }

  resetForm();
}

// EDIT
function editData(btn){

  editRow = btn
    .parentElement.parentElement;

  document.getElementById("nama")
    .value = editRow.cells[0].innerText;

  document.getElementById("barang")
    .value = editRow.cells[1].innerText;

  document.getElementById("kondisi")
    .value = editRow.cells[2].innerText;

  document.getElementById("btnSimpan")
    .innerText="Update Data";
}

// HAPUS
function hapusData(btn){

  if(confirm("Hapus data ini?")){
    btn.parentElement
      .parentElement.remove();
  }
}

// RESET FORM
function resetForm(){

  document.getElementById("nama").value="";
  document.getElementById("barang").value="";
  document.getElementById("kondisi").value="";
}

// SEARCH
function searchTable(){

  let input = document
    .getElementById("searchInput")
    .value.toLowerCase();

  let tr = document
    .getElementById("dataTable")
    .getElementsByTagName("tr");

  for(let i=1;i<tr.length;i++){

    let td = tr[i]
      .getElementsByTagName("td");

    let cocok=false;

    for(let j=0;j<td.length;j++){
      if(td[j]){
        let text = td[j]
          .textContent.toLowerCase();

        if(text.indexOf(input)>-1){
          cocok=true;
        }
      }
    }

    tr[i].style.display=
      cocok?"":"none";
  }
}
