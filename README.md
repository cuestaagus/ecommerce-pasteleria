# Miguita

Proyecto de e-commerce desarrollado con React para una pastelería artesanal.

## Tecnologías

- React
- JavaScript
- Vite
- CSS
- React Router DOM
- Context API

## Componentes

- `Navbar`: muestra el nombre de la tienda y las categorías de productos.
- `CartWidget`: muestra el icono del carrito y la cantidad total de unidades agregadas.
- `MainLayout`: estructura compartida que mantiene la Navbar visible en todas las rutas.
- `ItemListContainer`: gestiona la carga y filtrado de productos.
- `ItemList`: recorre la lista de productos.
- `Item`: muestra cada producto y permite acceder a su vista de detalle.
- `ItemDetailContainer`: obtiene el producto correspondiente mediante su ID.
- `ItemDetail`: muestra la información del producto y conecta la selección de cantidades con el carrito.
- `ItemCount`: permite seleccionar cantidades según el stock.
- `Cart`: muestra los productos agregados, sus cantidades, subtotales y el total de compra.
- `CartContext`: administra el estado global del carrito mediante Context API.
- `CartProvider`: proporciona el estado y las funciones del carrito a toda la aplicación.

## Organización de datos y servicios

- `src/mock/asyncMock.js`: contiene los productos de prueba y las categorías.
- `src/services/products.js`: centraliza las funciones `getProducts()` y `getProductById()`, que simulan consultas asíncronas mediante promesas.

## Evidencias de implementación

### Navbar y CartWidget
Implementados en `src/components/Navbar.jsx` y `src/components/CartWidget.jsx`.
El `CartWidget` consume el contexto global mediante el hook `useCart` y muestra la cantidad total de unidades agregadas al carrito.

### Props
`App.jsx` envía la prop `greeting` a `ItemListContainer.jsx`, que muestra el mensaje de bienvenida.

### Listado dinámico de productos
Se utilizan `useEffect`, `useState` y `async/await` para cargar los productos simulando una API. Luego, `ItemList.jsx` los recorre con `.map()` y `Item.jsx` muestra sus datos.

### Vista de detalle del producto

Se utiliza `ItemDetailContainer` para obtener un producto específico mediante `getProductById()`, que devuelve una promesa. Se gestiona la carga y los posibles errores con `useEffect` y `useState`.

`ItemDetail` recibe el producto mediante props y muestra su información. Además, `ItemCount` permite seleccionar la cantidad deseada sin superar el stock disponible.

## Carrito de compras
Se implementó un contexto global mediante Context API para administrar el carrito.

`CartContext` proporciona las siguientes funciones:
- `addItem()`: agrega productos y suma cantidades cuando el producto ya existe.
- `removeItem()`: elimina un producto por su ID.
- `clear()`: vacía el carrito.
- `isInCart()`: comprueba si un producto ya está agregado.

Las actualizaciones del estado se realizan de manera inmutable mediante métodos como `.map()`, `.filter()` y el operador spread.

El `CartProvider` envuelve la aplicación desde `main.jsx`, permitiendo mantener el estado del carrito al navegar entre distintas rutas.

La vista `Cart.jsx` permite consultar los productos agregados, sus cantidades, precios unitarios, subtotales y el total general. También permite eliminar productos individualmente, vaciar el carrito y acceder a una opción de finalización de compra simulada.

El estado del carrito se mantiene durante la navegación, pero todavía no persiste al recargar la página.


## Navegación con React Router DOM

Se utiliza `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink` y `Outlet` para implementar la navegación entre las diferentes vistas.

Las rutas implementadas son:

- `/`: página principal con el listado de productos.
- `/category/:id`: listado de productos filtrados por categoría.
- `/item/:id`: vista de detalle de cada producto.
- `/cart`: vista del carrito de compras.
- `*`: página NotFound para rutas inexistentes.

Se utiliza `useParams` para recuperar los parámetros dinámicos de las URL y mostrar el contenido correspondiente.

## Instalación y ejecución

1. Clonar el repositorio:

`git clone https://github.com/cuestaagus/ecommerce-pasteleria.git`

2. Entrar en la carpeta del proyecto:

`cd ecommerce-pasteleria`

3. Instalar las dependencias:

`npm install`

4. Iniciar el servidor de desarrollo:

`npm run dev`

5. Abrir en el navegador la dirección que indique la terminal, normalmente `http://localhost:5173`