# Publicación de productos y ofertas — NRD Web

Fecha: 2026-12-09. Repositorio: yosbany/nrd-web.

## Flujo editorial

1. Revisar `views/home/products.js`: DEFAULT_CATEGORIES contiene las tarjetas grandes de “Lo que más pedís”; DEFAULT_PRODUCTS contiene productos individuales de “Algunos favoritos”. Agregar una entrada con ID único, nombre, categoría (para productos), descripción, imagen y alt. Mantener entradas existentes salvo solicitud explícita.
2. Guardar fotos originales en `assets/images/products/`, preferentemente WebP. Si falla la transferencia directa, usar Drive privado NRD-Transfer: subir el archivo de conversación mediante Google Drive upload_file (file_uri), obtener metadata/URL, recuperar con fetch(download_raw_file=true, include_base64=true), pasar b64_string directamente a GitHub create_blob(encoding=base64). Comprobar tamaño, formato y blob. No cambiar permisos ni publicar enlaces de Drive.
3. Campos opcionales: badge (texto, p. ej. Oferta, Nuevo, Destacado), price (número UYU), previousPrice (número mayor que price), unit (p. ej. kg o unidad), active (false para ocultar), order (orden del carrusel). No inventar precios, descuentos o disponibilidad. En las tarjetas grandes se conserva el orden del array.
4. Ejemplo de producto (sin precio hasta que se confirme): `{ id: 'producto-nuevo', name: 'Producto nuevo', category: 'Panadería', description: 'Descripción', img: 'assets/images/products/producto-nuevo.webp', alt: 'Producto nuevo', badge: 'Nuevo' }`. Para categorías usar image en lugar de img.
5. Las tarjetas abren WhatsApp con una consulta prellenada que identifica el producto o categoría. Nuestro local mantiene el enlace interno a ubicación. Los botones generales de catálogo y PedidosYa permanecen.
6. Los productos locales tienen prioridad sobre entradas de la API con el mismo ID. El resto de entradas de API sigue disponible. No crear otro sistema de gestión.
7. Commit atómico en main, con imagen y configuración juntas; verificar archivo y cambios en Git, comprobar GitHub Pages y abrir una tarjeta para validar URL, mensaje, imagen y etiquetas en escritorio y móvil. No afirmar validación visual si no se pudo realizar.
