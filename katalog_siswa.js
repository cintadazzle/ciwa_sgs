
// COUNTER + STOK
document.querySelectorAll(".card").forEach(card=>{

  let plus = card.querySelector(".plus");
  let minus = card.querySelector(".minus");
  let jumlah = card.querySelector(".jumlah");
  let stok = card.querySelector(".stok");

  let jml = 0;
  let stk = 5;

  plus.onclick = ()=>{
    if(jml < stk){
      jml++;
      stk--;
      update();
    }
  };

  minus.onclick = ()=>{
    if(jml > 0){
      jml--;
      stk++;
      update();
    }
  };

  function update(){
    jumlah.innerText = jml;
    stok.innerText = stk;
  }

});


// SEARCH
document.getElementById("search").addEventListener("keyup", function(){

  let value = this.value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card=>{
    let nama = card.dataset.nama;

    if(nama.includes(value)){
      card.style.display="block";
    }else{
      card.style.display="none";
    }
  });

});
