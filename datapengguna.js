let barisDipilih;

// buka modal
function openModal(btn){
  barisDipilih = btn.parentElement.parentElement;
  document.getElementById("modalHapus")
    .classList.add("show");
}

// tutup modal
function closeModal(){
  document.getElementById("modalHapus")
    .classList.remove("show");
}

// hapus data
function hapusData(){
  barisDipilih.remove();
  closeModal();
}
function searchTable(){

  let input = document
    .getElementById("searchInput")
    .value.toLowerCase();

  let table = document
    .getElementById("dataTable");

  let tr = table.getElementsByTagName("tr");

  for(let i = 0; i < tr.length; i++){

    let td = tr[i].getElementsByTagName("td");
    let cocok = false;

    for(let j = 0; j < td.length; j++){
      if(td[j]){
        let text = td[j].textContent
          .toLowerCase();

        if(text.indexOf(input) > -1){
          cocok = true;
        }
      }
    }

    tr[i].style.display = cocok ? "" : "none";
  }
}
