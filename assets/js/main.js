// --- LÓGICA DO PRELOADER ---
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.style.opacity = "0"; // Ajustado para 0 (fade out)
    preloader.style.transition = "opacity 0.5s ease";
    
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  }
});

// --- LÓGICA DO MENU MOBILE ---
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const menuMobile = document.querySelector(".menu-mobile");
  const overlay = document.querySelector(".overlay");
  const closeBtn = document.getElementById("closeMenu");

  const toggleMenu = () => {
    menuMobile.classList.toggle("active");
    overlay.classList.toggle("active");
  };

  if (hamburger) hamburger.addEventListener("click", toggleMenu);
  if (overlay) overlay.addEventListener("click", toggleMenu);
  if (closeBtn) closeBtn.addEventListener("click", toggleMenu);
});

/* ==========================================
   ADICIONE NOVAS FUNÇÕES ABAIXO DESTA LINHA


    function _0x3f2a(a){return a*2}
document.addEventListener("contextmenu", e => e.preventDefault());

   ========================================== */
document.addEventListener("DOMContentLoaded", function () {
  const mosaicItems = document.querySelectorAll(".mosaic-custom-grid .mosaic-item");
  const productLists = document.querySelectorAll(".mosaic-products-area .products-list");

  function activateMosaic(targetItem) {
    if (!targetItem) return;

    mosaicItems.forEach((item) => {
      const isSelected = item === targetItem;
      item.classList.toggle("active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
    });

    const targetId = targetItem.getAttribute("data-target");
    productLists.forEach((list) => {
      list.classList.toggle("active", list.id === `prod-${targetId}`);
    });
  }

  mosaicItems.forEach((item) => {
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");

    item.addEventListener("click", () => activateMosaic(item));

    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateMosaic(item);
      }
    });
  });

  // Garante sincronia inicial caso haja um item já marcado como .active no HTML
  const initialActive =
    document.querySelector(".mosaic-custom-grid .mosaic-item.active") || mosaicItems[0];
  activateMosaic(initialActive);
});


