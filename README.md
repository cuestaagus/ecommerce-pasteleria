# Miguita 🍪

Proyecto de e-commerce desarrollado con React para una pastelería artesanal.

## Tecnologías

- React
- JavaScript
- Vite
- CSS
- React Router DOM
- Context API
- Firebase Authentication
- Cloud Firestore

## Componentes

- `Navbar`: muestra el nombre de la tienda, las categorías y las opciones de autenticación.
- `CartWidget`: muestra el icono del carrito y la cantidad total de unidades agregadas.
- `MainLayout`: estructura compartida que mantiene la Navbar visible en todas las rutas.
- `ItemListContainer`: gestiona la carga y el filtrado de productos.
- `ItemList`: recorre la lista de productos.
- `Item`: muestra cada producto y permite acceder a su vista de detalle.
- `ItemDetailContainer`: obtiene el producto correspondiente mediante su ID.
- `ItemDetail`: muestra la información del producto y conecta la selección de cantidades con el carrito.
- `ItemCount`: permite seleccionar cantidades según el stock.
- `Cart`: muestra los productos agregados, sus cantidades, subtotales y el total de compra.
- `ProtectedRoute`: protege las rutas que requieren autenticación.
- `Register`: permite registrar nuevos usuarios.
- `Login`: permite iniciar sesión.
- `Checkout`: muestra el resumen de compra, recopila los datos del comprador y genera la orden.

## Organización de datos y servicios

- `src/services/products.js`: centraliza las funciones `getProducts()` y `getProductById()`, que consultan los productos almacenados en Cloud Firestore.
- `src/firebase/config.js`: configura e inicializa Firebase, Firestore y Authentication.
- `src/context/CartContext.jsx`: administra el estado global del carrito.
- `src/context/AuthContext.jsx`: administra el estado de autenticación y las funciones de registro, inicio y cierre de sesión.

## Carrito de compras

Se implementó un contexto global mediante Context API para administrar el carrito.

`CartContext` proporciona las siguientes funciones:

- `addItem()`: agrega productos y suma cantidades cuando el producto ya existe.
- `removeItem()`: elimina un producto por su ID.
- `clear()`: vacía el carrito.
- `isInCart()`: comprueba si un producto ya está agregado.
- `totalItems`: calcula la cantidad total de unidades del carrito.

Las actualizaciones del estado se realizan de manera inmutable mediante métodos como `.map()`, `.filter()` y el operador spread.

El `CartProvider` envuelve la aplicación desde `main.jsx`, permitiendo compartir el estado del carrito entre los distintos componentes.

La vista `Cart` permite consultar los productos agregados, sus cantidades, precios unitarios, subtotales y el total general. También permite eliminar productos individualmente, vaciar el carrito y acceder a la finalización de compra.

## Navegación con React Router DOM

Se utiliza `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink` y `Outlet` para implementar la navegación entre las diferentes vistas.

Las rutas implementadas son:

- `/`: página principal con el listado de productos.
- `/category/:id`: listado de productos filtrados por categoría.
- `/item/:id`: vista de detalle de cada producto.
- `/cart`: vista del carrito de compras.
- `/register`: registro de usuarios.
- `/login`: inicio de sesión.
- `/checkout`: finalización de compra, protegida mediante `ProtectedRoute`.
- `*`: página NotFound para rutas inexistentes.

Se utiliza `useParams` para recuperar los parámetros dinámicos de las URL y mostrar el contenido correspondiente.

## Autenticación con Firebase

Se implementó Firebase Authentication con el método de correo electrónico y contraseña.

Las funcionalidades incluyen:

- Registro de usuarios.
- Inicio de sesión.
- Cierre de sesión.
- Persistencia de la sesión.
- Visualización del correo del usuario autenticado en la Navbar.

`AuthContext` centraliza el estado del usuario y proporciona las funciones de autenticación mediante el hook `useAuth`.

## Finalización de compra

Se implementó un flujo de compra que permite:

- Acceder al checkout únicamente con una sesión iniciada.
- Consultar el resumen de los productos y el total.
- Completar los datos del comprador.
- Registrar la orden en Cloud Firestore.
- Asociar cada pedido al usuario autenticado.
- Mostrar una confirmación con el número de orden.
- Vaciar el carrito después de guardar correctamente el pedido.

Los pedidos se almacenan en la colección `orders` de Firestore.

## Base de datos y seguridad

Los productos se almacenan en la colección `products` de Cloud Firestore.

Las reglas de seguridad permiten la lectura pública de productos, pero bloquean su modificación desde el cliente.

La colección `orders` permite crear pedidos a usuarios autenticados, consultar únicamente los pedidos propios y bloquea su modificación y eliminación.


### Estructura de las colecciones

**Colección `products`**

Cada documento representa un producto e incluye los siguientes campos:

```json
{
  "name": "Cookies con chips",
  "description": "Cookies artesanales con chips de chocolate.",
  "price": 4.5,
  "img": "URL de la imagen",
  "category": "Cookies",
  "stock": 12
}
```

**Colección `orders`**

Cada documento representa una compra realizada por un usuario autenticado.

```json
{
  "userId": "ID del usuario autenticado",
  "buyer": {
    "name": "Nombre del comprador",
    "email": "correo@ejemplo.com",
    "phone": "123456789",
    "address": "Dirección de entrega"
  },
  "items": [
    {
      "id": "1",
      "name": "Cookies con chips",
      "price": 4.5,
      "quantity": 2
    }
  ],
  "total": 9,
  "date": "Timestamp generado mediante serverTimestamp()"
}
```

Los ejemplos son ilustrativos y no contienen información real de usuarios.


## Instalación y ejecución

1. Clonar el repositorio:

`git clone https://github.com/cuestaagus/ecommerce-pasteleria.git`

2. Entrar en la carpeta del proyecto:

`cd ecommerce-pasteleria`

3. Instalar las dependencias:

`npm install`

4. Configurar las variables de entorno de Firebase creando un archivo `.env` en la raíz del proyecto:

`VITE_FIREBASE_API_KEY`

`VITE_FIREBASE_AUTH_DOMAIN`

`VITE_FIREBASE_PROJECT_ID`

`VITE_FIREBASE_STORAGE_BUCKET`

`VITE_FIREBASE_MESSAGING_SENDER_ID`

`VITE_FIREBASE_APP_ID`

Completar cada variable con los valores correspondientes de la configuración de la aplicación web en Firebase.

5. Iniciar el servidor de desarrollo:

`npm run dev`

6. Abrir en el navegador la dirección que indique la terminal, normalmente `http://localhost:5173`.

**Nota:** el archivo `.env` no debe subirse al repositorio. Cada entorno debe configurar sus propias variables de Firebase.