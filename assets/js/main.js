/* PIGNUS V2 — interacciones mínimas, sin dependencias. */
(function () {
  "use strict";

  var prefiereQuieto = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Navegación móvil ---------- */
  var boton = document.querySelector(".menu-boton");
  var nav = document.getElementById("nav-principal");

  if (boton && nav) {
    var cerrarMenu = function () {
      nav.classList.remove("abierto");
      boton.setAttribute("aria-expanded", "false");
    };

    boton.addEventListener("click", function () {
      var abierto = nav.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    });

    nav.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) cerrarMenu();
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && nav.classList.contains("abierto")) {
        cerrarMenu();
        boton.focus();
      }
    });

    document.addEventListener("click", function (evento) {
      if (!nav.classList.contains("abierto")) return;
      if (nav.contains(evento.target) || boton.contains(evento.target)) return;
      cerrarMenu();
    });
  }

  /* ---------- Sombra de cabecera al hacer scroll ---------- */
  var cabecera = document.getElementById("cabecera");
  if (cabecera) {
    var marcarScroll = function () {
      cabecera.classList.toggle("cabecera--movida", window.scrollY > 12);
    };
    marcarScroll();
    window.addEventListener("scroll", marcarScroll, { passive: true });
  }

  /* ---------- Aparición de bloques ---------- */
  var revelables = Array.prototype.slice.call(document.querySelectorAll("[data-revelar]"));

  if (!("IntersectionObserver" in window) || prefiereQuieto.matches) {
    revelables.forEach(function (el) {
      el.classList.add("esta-visible");
    });
  } else {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("esta-visible");
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revelables.forEach(function (el) {
      observador.observe(el);
    });
  }

  /* ---------- Capturas reales con respaldo ilustrativo ----------
     Si docs/screenshots/<nombre>.png existe y carga, se muestra y se oculta
     la escena ilustrativa. Si falta o falla, la escena permanece visible. */
  var capturas = document.querySelectorAll("img[data-captura-img]");

  Array.prototype.forEach.call(capturas, function (img) {
    var figura = img.closest("figure");
    if (!figura) return;

    var mostrar = function () {
      if (img.naturalWidth > 0) {
        img.hidden = false;
        figura.classList.add("tiene-captura");
      }
    };

    var respaldar = function () {
      img.hidden = true;
      figura.classList.remove("tiene-captura");
    };

    img.addEventListener("load", mostrar);
    img.addEventListener("error", respaldar);

    if (img.complete) {
      if (img.naturalWidth > 0) mostrar();
      else respaldar();
    }
  });

  /* ---------- Redibujar apariciones si se activa movimiento reducido ---------- */
  if (prefiereQuieto.addEventListener) {
    prefiereQuieto.addEventListener("change", function (evento) {
      if (!evento.matches) return;
      revelables.forEach(function (el) {
        el.classList.add("esta-visible");
      });
    });
  }
})();
