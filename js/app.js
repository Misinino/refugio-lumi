/* Refugio Lumi · comportamiento del sitio (sin librerías externas) */
(function () {
    'use strict';

    var R = window.REFUGIO || { productos: [], trabajos: [], whatsapp: '56988842513', sitio: '' };
    var $ = function (s, c) { return (c || document).querySelector(s); };
    var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

    var ETIQUETA_CAT = { casitas: 'Casita', bancas: 'Bancas y sillones' };
    var ETIQUETA_FILTRO = { casitas: 'Casitas', bancas: 'Bancas y sillones' };
    var ESTADO = {
        'disponible': { chip: 'Disponible', boton: 'Comprar' },
        'a-pedido':   { chip: 'A pedido',   boton: 'Consultar' },
        'vendido':    { chip: 'Vendida',    boton: 'Avísame cuando haya' }
    };
    var ORDEN = { 'disponible': 0, 'a-pedido': 1, 'vendido': 2 };

    function precio(n) {
        return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    function wa(texto) {
        return 'https://wa.me/' + R.whatsapp + '?text=' + encodeURIComponent(texto);
    }
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    /* ---------- Enlaces de WhatsApp con mensaje prellenado ---------- */
    $$('[data-wa]').forEach(function (a) { a.href = wa(a.getAttribute('data-wa')); });

    /* ---------- Menú en celular ---------- */
    var menuBtn = $('.menu-btn'), menu = $('#menu');
    if (menuBtn && menu) {
        menuBtn.addEventListener('click', function () {
            var abierto = menu.classList.toggle('abierto');
            menuBtn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        });
        $$('a', menu).forEach(function (a) {
            a.addEventListener('click', function () {
                menu.classList.remove('abierto');
                menuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------- Visor de fotos ---------- */
    var visor = $('#visor'), vImg = $('#visor-img'), vPie = $('#visor-pie');
    var vLista = [], vPos = 0, vX0 = null;

    function mostrarVisor() {
        var f = vLista[vPos];
        vImg.src = f.src;
        vImg.alt = f.alt || '';
        vPie.textContent = f.pie || '';
        var varias = vLista.length > 1;
        $('.visor-prev').hidden = !varias;
        $('.visor-next').hidden = !varias;
    }
    function abrirVisor(lista, pos) {
        vLista = lista; vPos = pos || 0;
        mostrarVisor();
        if (typeof visor.showModal === 'function') { visor.showModal(); } else { visor.setAttribute('open', ''); }
    }
    function moverVisor(d) {
        vPos = (vPos + d + vLista.length) % vLista.length;
        mostrarVisor();
    }
    if (visor) {
        $('.visor-cerrar').addEventListener('click', function () { visor.close(); });
        $('.visor-prev').addEventListener('click', function () { moverVisor(-1); });
        $('.visor-next').addEventListener('click', function () { moverVisor(1); });
        visor.addEventListener('click', function (e) { if (e.target === visor) { visor.close(); } });
        visor.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft' && vLista.length > 1) { moverVisor(-1); }
            if (e.key === 'ArrowRight' && vLista.length > 1) { moverVisor(1); }
        });
        visor.addEventListener('pointerdown', function (e) { vX0 = e.clientX; });
        visor.addEventListener('pointerup', function (e) {
            if (vX0 === null || vLista.length < 2) { vX0 = null; return; }
            var dx = e.clientX - vX0; vX0 = null;
            if (Math.abs(dx) > 50) { moverVisor(dx < 0 ? 1 : -1); }
        });
    }

    /* ---------- Catálogo ---------- */
    var grilla = $('#grilla'), filtros = $('#filtros');
    var visibles = R.productos.filter(function (p) { return p.estado !== 'oculto'; })
        .sort(function (a, b) { return ORDEN[a.estado] - ORDEN[b.estado]; });

    function tarjeta(p) {
        var est = ESTADO[p.estado] || ESTADO['a-pedido'];
        var vendido = p.estado === 'vendido';
        var msg = vendido
            ? 'Hola, vi que la ' + p.nombre + ' está vendida. Avísame cuando tengas otra, por favor.'
            : (p.estado === 'disponible'
                ? 'Hola, quisiera comprar: ' + p.nombre
                : 'Hola, quisiera consultar por: ' + p.nombre);
        var cat = ETIQUETA_CAT[p.categoria] || 'Madera';
        var pie = vendido
            ? '<p class="repondre">Pronto repondremos stock.</p>'
            : '';
        var precioHtml = (p.precio != null)
            ? '<span class="precio' + (vendido ? ' precio-tachado' : '') + '">' + precio(p.precio) + '</span>'
            : '<span class="precio precio-pronto">Precio por confirmar</span>';

        var el = document.createElement('article');
        el.className = 'tarjeta reveal estado-' + p.estado;
        el.setAttribute('data-cat', p.categoria);
        el.innerHTML =
            '<button class="tarjeta-foto" type="button" aria-label="Ver fotos de ' + esc(p.nombre) + '">' +
                '<img src="' + esc(p.fotos[0]) + '" width="800" height="800" decoding="async" alt="' + esc(p.nombre) + '">' +
                (vendido ? '<span class="sello" aria-hidden="true">VENDIDA</span>' : '') +
            '</button>' +
            '<div class="tarjeta-cuerpo">' +
                '<p class="tarjeta-etq"><span>' + esc(cat) + '</span><span class="chip chip-' + p.estado + '">' + est.chip + '</span></p>' +
                '<h3>' + esc(p.nombre) + '</h3>' +
                '<p class="tarjeta-detalle">' + esc(p.detalle || '') + '</p>' +
                pie +
                '<div class="tarjeta-pie">' + precioHtml +
                    '<a class="btn btn-chico btn-wsp" href="' + wa(msg) + '" target="_blank" rel="noopener">' +
                    '<img src="img/logo_wsp.webp" width="22" height="22" alt="">' + est.boton + '</a>' +
                '</div>' +
            '</div>';

        $('.tarjeta-foto', el).addEventListener('click', function () {
            abrirVisor(p.fotos.map(function (f, i) {
                return { src: f, alt: p.nombre + (p.fotos.length > 1 ? ' (foto ' + (i + 1) + ')' : ''), pie: p.nombre };
            }), 0);
        });
        return el;
    }

    function tarjetaMas() {
        var el = document.createElement('article');
        el.className = 'tarjeta tarjeta-mas reveal';
        el.innerHTML =
            '<img src="img/dibujos/lumi-casita.webp" width="211" height="187" loading="lazy" alt="">' +
            '<h3>Más creaciones en camino</h3>' +
            '<p>Casitas, jardineras, bancas y mesas. ¿Buscas algo en particular? Cuéntame y lo conversamos.</p>' +
            '<a class="btn btn-chico btn-secundario" href="#a-pedido">Ver trabajos a medida</a>';
        return el;
    }

    if (grilla) {
        visibles.forEach(function (p) { grilla.appendChild(tarjeta(p)); });
        grilla.appendChild(tarjetaMas());

        var cats = [];
        visibles.forEach(function (p) { if (cats.indexOf(p.categoria) < 0) { cats.push(p.categoria); } });
        if (cats.length > 1 && filtros) {
            filtros.hidden = false;
            var opciones = [{ k: 'todo', t: 'Todo' }].concat(cats.map(function (c) {
                return { k: c, t: ETIQUETA_FILTRO[c] || c };
            }));
            opciones.forEach(function (o, i) {
                var b = document.createElement('button');
                b.type = 'button'; b.className = 'filtro'; b.textContent = o.t;
                b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
                b.addEventListener('click', function () {
                    $$('.filtro', filtros).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
                    b.setAttribute('aria-pressed', 'true');
                    $$('.tarjeta[data-cat]', grilla).forEach(function (t) {
                        t.hidden = !(o.k === 'todo' || t.getAttribute('data-cat') === o.k);
                    });
                });
                filtros.appendChild(b);
            });
        }
    }

    /* ---------- Trabajos a medida ---------- */
    var cont = $('#trabajos');
    if (cont && R.trabajos && R.trabajos.length) {
        var lista = R.trabajos.map(function (t) { return { src: t.foto, alt: t.titulo, pie: t.titulo }; });
        var principal = R.trabajos[0];
        var html =
            '<figure class="trabajo-principal">' +
                '<button type="button" class="trabajo-foto" data-i="0" aria-label="Ampliar foto: ' + esc(principal.titulo) + '">' +
                    '<img src="' + esc(principal.foto) + '" width="855" height="896" decoding="async" alt="' + esc(principal.titulo) + '">' +
                '</button>' +
                '<figcaption><strong>' + esc(principal.titulo) + '</strong>' + (principal.detalle ? '<span>' + esc(principal.detalle) + '</span>' : '') + '</figcaption>' +
            '</figure>';
        if (R.trabajos.length > 1) {
            html += '<div class="trabajo-miniaturas">' + R.trabajos.slice(1).map(function (t, i) {
                return '<button type="button" class="trabajo-foto" data-i="' + (i + 1) + '" aria-label="Ampliar foto: ' + esc(t.titulo) + '">' +
                    '<img src="' + esc(t.foto) + '" loading="lazy" alt="' + esc(t.titulo) + '"></button>';
            }).join('') + '</div>';
        }
        cont.innerHTML = html;
        $$('.trabajo-foto', cont).forEach(function (b) {
            b.addEventListener('click', function () { abrirVisor(lista, parseInt(b.getAttribute('data-i'), 10)); });
        });
    }

    /* ---------- Datos estructurados para buscadores ---------- */
    if (visibles.length) {
        var base = R.sitio || location.origin + '/';
        var ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': visibles.map(function (p) {
                var item = {
                    '@type': 'Product',
                    name: p.nombre,
                    description: p.detalle || p.nombre,
                    image: base + p.fotos[0],
                    brand: { '@type': 'Brand', name: 'Refugio Lumi' }
                };
                if (p.precio != null) {
                    item.offers = {
                        '@type': 'Offer', priceCurrency: 'CLP', price: p.precio, url: base + '#catalogo',
                        availability: p.estado === 'vendido' ? 'https://schema.org/OutOfStock'
                            : (p.estado === 'a-pedido' ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock')
                    };
                }
                return item;
            })
        });
        document.head.appendChild(ld);
    }

    /* ---------- Aparición suave al hacer scroll ---------- */
    var items = $$('.reveal');
    var quiereMovimiento = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (quiereMovimiento && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        items.forEach(function (el) { io.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add('visible'); });
    }

    var anio = $('#anio');
    if (anio) { anio.textContent = new Date().getFullYear(); }
})();
