/*
  OP Cocina · Pantalla de carga
  Tres tarjetas de receta flotan en 3D, giran y se alternan.

  Uso:
    <script src="op-carga.js"></script>
    opCarga.mostrar();          // aparece a pantalla completa
    opCarga.ocultar();          // se desvanece y se quita
  Opcional, antes de mostrar:
    opCarga.configurar({ recetas: [{ img: 'img/locro.jpg', nombre: 'Locro' }, ...],
                         logo: 'img/op-logo-tinta.png', logoOscuro: 'img/op-logo-crema.png',
                         texto: 'Preparando tu cocina' });
  Modo oscuro: se activa con la clase "dark" en <html> o <body>, o con el modo oscuro del sistema.
*/
(function () {
  var CFG = {
    recetas: [
      { img: 'img/Tortillaespanola.jpg', nombre: 'Tortilla española' },
      { img: 'img/pastaconpesto.jpg', nombre: 'Pasta con pesto' },
      { img: 'img/ensaladagriega.jpg', nombre: 'Ensalada griega' },
      { img: 'img/medialunas-caseras.jpg', nombre: 'Medialunas caseras' },
      { img: 'img/flancasero.jpg', nombre: 'Flan casero' },
      { img: 'img/tarta-de-tomate-y-queso.jpg', nombre: 'Tarta de tomate y queso' }
    ],
    logo: 'img/op-logo-tinta.png',
    logoOscuro: 'img/op-logo-crema.png',
    texto: 'Preparando tu cocina',
    vuelta: 6000 // ms por vuelta completa del carrusel
  };

  var CSS = '' +
  '.opc{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;' +
  'background:radial-gradient(120% 70% at 50% 18%,#F6EAD3 0%,#EFDFC2 45%,#DCC9A7 100%);overflow:hidden;' +
  'font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;transition:opacity .45s ease;opacity:1}' +
  '.opc.opc-fuera{opacity:0;pointer-events:none}' +
  '.opc::before{content:"";position:absolute;inset:0;pointer-events:none;' +
  'background:linear-gradient(90deg,transparent 12%,rgba(255,250,238,.55) 15%,transparent 19%,transparent 30%,rgba(255,250,238,.3) 32%,transparent 34%,' +
  'transparent 68%,rgba(255,250,238,.5) 72%,transparent 77%,transparent 85%,rgba(255,250,238,.28) 87%,transparent 89%);' +
  '-webkit-mask:linear-gradient(#000 0%,rgba(0,0,0,.6) 55%,transparent 80%);mask:linear-gradient(#000 0%,rgba(0,0,0,.6) 55%,transparent 80%)}' +
  '.opc-piso{position:absolute;left:0;right:0;top:66%;height:16%;background:radial-gradient(60% 50% at 50% 50%,rgba(255,250,238,.55),transparent 70%);pointer-events:none}' +
  '.opc-logo{position:relative;width:min(34vw,190px);height:auto;margin-bottom:min(5vh,40px);user-select:none}' +
  '.opc-escena{position:relative;width:100%;height:min(62vh,640px);perspective:1500px}' +
  '.opc-carta{position:absolute;left:50%;top:50%;width:min(64vw,360px);aspect-ratio:0.66;margin:0;' +
  'transform-origin:50% 50%;will-change:transform,filter;backface-visibility:hidden}' +
  '.opc-cara{position:absolute;inset:0;border-radius:22px;background:#FBF7EC;box-shadow:0 18px 40px rgba(58,46,32,.22),0 2px 6px rgba(58,46,32,.12);' +
  'padding:5.5%;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden}' +
  '.opc-cara::before{content:"";position:absolute;inset:3.2%;border:1.5px solid rgba(184,154,100,.85);border-radius:14px;pointer-events:none}' +
  '.opc-cara::after{content:"";position:absolute;left:50%;top:0;width:26%;height:2.2%;transform:translateX(-50%);background:#B89A64;opacity:.85}' +
  '.opc-foto{position:relative;width:100%;aspect-ratio:1;border-radius:14px;object-fit:cover;display:block;background:#2b2925;margin-top:6%}' +
  '.opc-nombre{position:relative;margin:auto 0;text-align:center;font-family:Georgia,"Times New Roman",serif;font-weight:700;color:#1A1A1A;' +
  'font-size:min(6.6vw,26px);line-height:1.15;padding:0 4%}' +
  '.opc-linea{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:4%}' +
  '.opc-linea i{display:block;width:22%;height:1.5px;background:#B89A64}' +
  '.opc-linea b{display:block;width:8px;height:8px;border-radius:50%;background:#EF9F27}' +
  '.opc-brillo{position:absolute;inset:0;border-radius:22px;pointer-events:none;' +
  'background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.28) 50%,transparent 70%);background-size:300% 100%}' +
  '.opc-sombra{position:absolute;left:50%;top:50%;width:min(52vw,280px);height:28px;margin-left:calc(min(52vw,280px)/-2);' +
  'border-radius:50%;background:rgba(90,70,48,.22);filter:blur(14px);pointer-events:none}' +
  '.opc-texto{position:relative;margin-top:min(4vh,32px);color:#575147;font-size:16px;letter-spacing:.01em;display:flex;align-items:baseline;gap:2px}' +
  '.opc-texto span{display:inline-block;width:4px;height:4px;margin-left:4px;border-radius:50%;background:#575147;animation:opc-p 1.2s infinite ease-in-out}' +
  '.opc-texto span:nth-child(2){animation-delay:.15s}.opc-texto span:nth-child(3){animation-delay:.3s;background:#EF9F27}' +
  '@keyframes opc-p{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}' +
  // modo oscuro
  '.opc.opc-oscuro{background:radial-gradient(120% 70% at 50% 18%,#2E2C28 0%,#1A1A1A 60%,#121212 100%)}' +
  '.opc.opc-oscuro::before{opacity:.15}.opc.opc-oscuro .opc-piso{opacity:.15}' +
  '.opc.opc-oscuro .opc-cara{background:#272624;box-shadow:0 18px 40px rgba(0,0,0,.5)}' +
  '.opc.opc-oscuro .opc-nombre{color:#FBF7EC}.opc.opc-oscuro .opc-texto{color:#D8D0BE}.opc.opc-oscuro .opc-texto span{background:#D8D0BE}' +
  '.opc.opc-oscuro .opc-texto span:nth-child(3){background:#EF9F27}.opc.opc-oscuro .opc-sombra{background:rgba(0,0,0,.5)}';

  var raiz = null, cartas = [], sombras = [], raf = 0, t0 = 0, asignadas = [0, 1, 2], vueltas = [0, 0, 0];

  function oscuro() {
    var h = document.documentElement, b = document.body;
    if (h.classList.contains('dark') || (b && b.classList.contains('dark'))) return true;
    if (h.getAttribute('data-theme') === 'dark' || (b && b.getAttribute('data-theme') === 'dark')) return true;
    if (h.getAttribute('data-theme') === 'light') return false; // el tema elegido en la app manda sobre el del sistema
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function llenar(carta, i) {
    var r = CFG.recetas[i % CFG.recetas.length];
    carta.querySelector('.opc-foto').src = r.img;
    carta.querySelector('.opc-foto').alt = r.nombre;
    carta.querySelector('.opc-nombre').textContent = r.nombre;
  }
  function construir() {
    if (!document.getElementById('opc-estilos')) { var s = el('style'); s.id = 'opc-estilos'; s.textContent = CSS; document.head.appendChild(s); }
    raiz = el('div', 'opc' + (oscuro() ? ' opc-oscuro' : ''));
    raiz.setAttribute('role', 'status'); raiz.setAttribute('aria-live', 'polite');
    raiz.appendChild(el('div', 'opc-piso'));
    var logo = el('img', 'opc-logo'); logo.src = oscuro() ? CFG.logoOscuro : CFG.logo; logo.alt = 'OP Cocina'; raiz.appendChild(logo);
    var escena = el('div', 'opc-escena'); raiz.appendChild(escena);
    cartas = []; sombras = [];
    for (var i = 0; i < 3; i++) {
      var sm = el('div', 'opc-sombra'); escena.appendChild(sm); sombras.push(sm);
      var c = el('div', 'opc-carta',
        '<div class="opc-cara"><img class="opc-foto" decoding="async"><div class="opc-nombre"></div>' +
        '<div class="opc-linea"><i></i><b></b><i></i></div><div class="opc-brillo"></div></div>');
      c.setAttribute('aria-hidden', 'true');
      escena.appendChild(c); cartas.push(c); llenar(c, i);
    }
    var tx = el('div', 'opc-texto'); tx.textContent = CFG.texto;
    for (var k = 0; k < 3; k++) tx.appendChild(el('span'));
    raiz.appendChild(tx);
    // precarga de las fotos
    CFG.recetas.forEach(function (r) { var im = new Image(); im.src = r.img; });
    asignadas = [0, 1, 2]; vueltas = [0, 0, 0];
  }
  function cuadro(ts) {
    if (!raiz) return;
    if (!t0) t0 = ts;
    var t = (ts - t0) / 1000, base = (ts - t0) / CFG.vuelta * 2 * Math.PI;
    var escena = raiz.querySelector('.opc-escena'), W = escena.clientWidth, H = escena.clientHeight;
    var R = Math.min(W * 0.3, 210);
    var orden = [];
    for (var i = 0; i < 3; i++) {
      var phi = base + i * 2 * Math.PI / 3;
      var x = R * Math.sin(phi) * 0.72, z = R * (1 - Math.cos(phi)), y = 14 * Math.sin(phi * 1.5 + i) - 10;
      var yaw = -0.55 * Math.sin(phi) + 0.08 * Math.sin(t * 0.9 + i), pitch = 0.07 * Math.sin(phi + 1), roll = 0.1 * Math.sin(phi * 0.5 + i * 2.1) - 0.04;
      // al pasar por atrás, la tarjeta cambia de receta
      var n = Math.floor((phi - Math.PI) / (2 * Math.PI)) + 1;
      if (n !== vueltas[i]) { vueltas[i] = n; asignadas[i] = (i + 3 * n) % CFG.recetas.length; llenar(cartas[i], asignadas[i]); }
      var d = z / (2 * R), c = cartas[i];
      c.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + (-z).toFixed(1) + 'px) ' +
        'rotateZ(' + roll.toFixed(3) + 'rad) rotateY(' + yaw.toFixed(3) + 'rad) rotateX(' + pitch.toFixed(3) + 'rad)';
      c.style.filter = 'brightness(' + (1 - 0.22 * d - 0.1 * Math.abs(Math.sin(yaw))).toFixed(3) + ')' + (d > 0.15 ? ' blur(' + (d * 3.5).toFixed(2) + 'px)' : '');
      c.style.zIndex = String(100 - Math.round(z));
      c.querySelector('.opc-brillo').style.backgroundPosition = (50 + yaw * 90).toFixed(1) + '% 0';
      var k = 1500 / (1500 + z), sm = sombras[i];
      sm.style.transform = 'translate(' + (x * k).toFixed(1) + 'px,' + (H * 0.43 - d * 40).toFixed(1) + 'px) scale(' + k.toFixed(3) + ')';
      sm.style.opacity = String(1 - d * 0.6);
    }
    raf = requestAnimationFrame(cuadro);
  }
  window.opCarga = {
    configurar: function (o) { for (var k in o) CFG[k] = o[k]; },
    mostrar: function () {
      if (raiz) return;
      construir(); document.body.appendChild(raiz); t0 = 0;
      var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (quieto) { cartas.forEach(function (c, i) { c.style.transform = 'translate(-50%,-50%)' + (i ? ' scale(.001)' : ''); }); sombras.forEach(function (s, i) { s.style.display = i ? 'none' : ''; s.style.transform = 'translateY(' + (raiz.querySelector('.opc-escena').clientHeight * 0.43) + 'px)'; }); }
      else raf = requestAnimationFrame(cuadro);
    },
    ocultar: function () {
      if (!raiz) return; var r = raiz; raiz = null;
      r.classList.add('opc-fuera'); setTimeout(function () { cancelAnimationFrame(raf); r.remove(); }, 480);
    }
  };
})();
