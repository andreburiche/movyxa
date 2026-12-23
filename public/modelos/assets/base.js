/* Comportamentos comuns dos modelos MOVYXA Premium. Tudo funciona sem JS; isto só melhora. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mobile = window.matchMedia("(max-width: 767px)").matches;

  // Vídeos de fundo: escolhe versão vertical no celular e respeita "reduzir movimento".
  document.querySelectorAll("video[data-src]").forEach(function (v) {
    var src = (mobile && v.dataset.srcMobile) || v.dataset.src;
    v.muted = true; v.playsInline = true; v.loop = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    if (reduce) { v.removeAttribute("autoplay"); return; }
    v.src = src;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  });

  // Cabeçalho ganha fundo depois do topo.
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 40); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Menu do celular.
  document.querySelectorAll("[data-menu-toggle]").forEach(function (btn) {
    var menu = document.getElementById(btn.getAttribute("aria-controls"));
    if (!menu) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        btn.setAttribute("aria-expanded", "false"); menu.classList.remove("is-open"); document.body.classList.remove("menu-open");
      });
    });
  });

  // Abas (role="tablist").
  document.querySelectorAll("[role=tablist]").forEach(function (list) {
    var tabs = list.querySelectorAll("[role=tab]");
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i); });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); select((i + 1) % tabs.length, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tabs[i].focus();
      list.dispatchEvent(new CustomEvent("tabchange", { detail: i }));
    }
  });

  // Contadores: animam uma vez quando aparecem. Sem IntersectionObserver, ficam no valor final.
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
        var t0 = performance.now(), dur = 1400;
        (function step(t) {
          var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = (end * e).toFixed(dec).replace(".", ",");
          if (k < 1) requestAnimationFrame(step);
        })(t0);
        setTimeout(function () { el.textContent = el.dataset.count.replace(".", ","); }, dur + 200);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { io.observe(c); });
  }

  // Formulários de demonstração: montam a mensagem e abrem o WhatsApp.
  document.querySelectorAll("form[data-whatsapp]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [form.dataset.whatsapp];
      form.querySelectorAll("input,select,textarea").forEach(function (f) {
        if (!f.name || !f.value || (f.type === "radio" && !f.checked)) return;
        var label = f.dataset.label || f.name;
        lines.push(label + ": " + f.value);
      });
      toast("Demonstração: no site do cliente, este pedido chega pronto no WhatsApp da empresa.");
      setTimeout(function () {
        window.open("https://wa.me/?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
      }, 900);
    });
  });

  function toast(msg) {
    var t = document.createElement("div");
    t.className = "mx-toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("show"); });
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 600); }, 4200);
  }

  // Selo "modelo de demonstração".
  if (!document.querySelector(".mx-demo") && !/[?&]clean/.test(location.search)) {
    var b = document.createElement("aside");
    b.className = "mx-demo"; b.setAttribute("aria-label", "Sobre este site");
    b.innerHTML = '<span class="mx-txt">Modelo fictício criado pela <b>MOVYXA</b></span>' +
      '<a href="https://wa.me/5521968880839?text=' + encodeURIComponent("Olá, MOVYXA! Vi o modelo " + document.title.split(/ [—|·] /)[0].trim() + " e quero um site assim.") + '" target="_blank" rel="noopener">Quero um assim</a>' +
      '<button type="button" aria-label="Fechar aviso">×</button>';
    b.querySelector("button").addEventListener("click", function () { b.remove(); });
    document.body.appendChild(b);
    // Só aparece depois da primeira tela, para não cobrir a abertura do site.
    var cinema = document.querySelectorAll("[data-cinema]");
    var showBadge = function () {
      var hide = window.scrollY < window.innerHeight * 0.6;
      cinema.forEach(function (c) { var r = c.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > window.innerHeight * 0.5) hide = true; });
      b.classList.toggle("mx-hide", hide);
    };
    showBadge(); window.addEventListener("scroll", showBadge, { passive: true });
  }
})();
