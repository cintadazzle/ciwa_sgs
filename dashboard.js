// TOGGLE SIDEBAR FULL HIDE
function toggleSidebar(){
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("close");
}

// SET ACTIVE MENU + HOVER FIX
function setActive(element){

  // hapus active semua
  const menus = document.querySelectorAll(".menu-item");
  menus.forEach(menu => {
    menu.classList.remove("active");
  });

  // tambah active ke yg diklik
  element.classList.add("active");
}
// BUKA MODAL
function openModal(){
  document.getElementById("logoutModal")
    .classList.add("show");
}

// TUTUP MODAL
function closeModal(){
  document.getElementById("logoutModal")
    .classList.remove("show");
}

// AKSI LOGOUT
function logout() {

  // Hapus data login (kalau ada)
  localStorage.removeItem("userLogin");

  // Pindah ke landing page
  window.location.href = "index.html";

}


  // arahkan ke login page
  // location.href = "login.html";

