# Camelot Comics Store

Proyecto académico de una tienda ficticia orientada a la cultura geek: cómics, mangas, libros, figuras de acción y accesorios.

## Archivos
- `index.html`: estructura y contenido de la página.
- `styles.css`: estilos, diseño responsive y presentación de tarjetas.
- `script.js`: catálogo, filtros, búsqueda y carrito de compras.

## Cómo editar el catálogo
Abrí `script.js` y buscá el array `geekProducts`. Cada objeto representa un producto. Podés modificar:
- `title`: nombre.
- `category`: Cómics, Manga, Libros, Figuras o Accesorios.
- `description`: descripción.
- `price`: precio numérico en pesos argentinos.
- `image`: URL de la imagen.

Para agregar un producto, copiá un objeto dentro del array, asignale un `id` distinto y completá sus datos. Para quitarlo, eliminá el objeto correspondiente.

## Sobre DummyJSON
La URL `https://dummyjson.com/products?limit=12` devuelve un catálogo genérico (por ejemplo, cosmética, ropa y tecnología), no un inventario de cómics o figuras. Por eso esta versión utiliza un array propio de productos temáticos en `script.js`, para que la tienda muestre artículos acordes a Camelot y no productos de belleza ajenos al proyecto. La estructura de los objetos es similar a la que se recibe habitualmente en JSON y sirve para practicar el manejo de datos en JavaScript.

Si la consigna exige consumir obligatoriamente una API externa, se puede incorporar otra fuente que tenga datos de cómics o productos geek. No se debe afirmar que DummyJSON contiene cómics o figuras porque no es así.

## Funcionalidades
- Catálogo con categorías y buscador.
- Carrito lateral con cantidades, eliminación y total.
- Persistencia del carrito mediante `localStorage`.
- Diseño adaptable a celulares, tablets y escritorio con Bootstrap y CSS.
- Formulario de contacto con Formspree.
- Sección de reseñas y video incrustado.

## Consideraciones
- Los productos, precios e imágenes de muestra son ilustrativos.
- El carrito y el botón de compra son demostrativos: no hay pagos reales.
- El formulario utiliza el endpoint Formspree configurado en el proyecto original. Verificá que siga activo antes de publicar.
- Para ver la página, abrí `index.html` en un navegador. Se requiere conexión a internet para cargar Google Fonts, Bootstrap y las imágenes externas.
