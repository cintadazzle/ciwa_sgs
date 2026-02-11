// SETUJUI
function setujui(btn){

  let row = btn
    .parentElement.parentElement;

  let statusCell =
    row.querySelector(".status");

  statusCell.innerText="Disetujui";
  statusCell.style.color="green";
}

// TOLAK
function tolak(btn){

  let row = btn
    .parentElement.parentElement;

  let statusCell =
    row.querySelector(".status");

  statusCell.innerText="Ditolak";
  statusCell.style.color="red";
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
