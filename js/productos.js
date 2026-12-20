/* =====================================================================
   REFUGIO LUMI · DATOS DEL SITIO
   Este es el único archivo que hay que tocar para actualizar el catálogo.

   CÓMO AGREGAR UN PRODUCTO
   1. Guarda la foto en img/productos/ (formato WebP, 800 x 800, producto centrado).
   2. Copia un bloque de la lista "productos" y cambia sus datos.

   CAMPOS
   id         nombre corto sin espacios ni tildes (ej. 'casita-bosque-claro')
   categoria  'casitas'  o  'bancas'  (bancas, sillones y otros)
   nombre     lo que se ve como título
   detalle    material, medida, etc.
   precio     número sin puntos (ej. 64990). Si no hay precio aún, pon null
   estado     'disponible'  -> botón "Comprar"
              'a-pedido'    -> botón "Consultar" (se fabrica por encargo)
              'vendido'     -> sello VENDIDA + botón "Avísame cuando haya"
              'oculto'      -> no se muestra (sirve para dejarlo preparado)
   fotos      una o varias; si hay varias, al tocar la foto se pueden pasar
   ===================================================================== */

window.REFUGIO = {
    sitio: 'https://refugiolumi.cl/',
    whatsapp: '56988842513',

    productos: [
        {
            id: 'casita-jardin-alto',
            categoria: 'casitas',
            nombre: 'Casita Jardín Alto',
            detalle: 'Madera envejecida (no incluye flores)',
            precio: 64990,
            estado: 'vendido',
            fotos: ['img/productos/casita-jardin-alto.webp']
        },
        {
            id: 'banca-rustica-respaldo',
            categoria: 'bancas',
            nombre: 'Banca Rústica Respaldo',
            detalle: 'Madera de pino · Método Yakisugi · 120 cm de largo',
            precio: 87990,
            estado: 'a-pedido',
            fotos: ['img/productos/banca-rustica-respaldo.webp']
        },
        {
            id: 'sillon-adirondack',
            categoria: 'bancas',
            nombre: 'Sillón Adirondack',
            detalle: 'Madera de pino',
            precio: 89990,
            estado: 'a-pedido',
            fotos: ['img/productos/sillon-adirondack.webp']
        }
    ],

    /* Trabajos a medida (sección "A pedido"). Agrega más fotos y aparecen solas. */
    trabajos: [
        {
            titulo: 'Cubierta para aire acondicionado',
            detalle: 'Hecha a medida, con puertas y celosía para que el equipo respire.',
            foto: 'img/productos/cubierta-aire-acondicionado.webp'
        }
    ]
};
