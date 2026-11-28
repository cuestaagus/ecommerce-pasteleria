# Miguita

Proyecto de e-commerce desarrollado con React para una pastelería artesanal.

## Tecnologías

- React
- JavaScript
- Vite
- CSS
- React Router DOM

## Componentes

- Navbar: muestra el nombre de la tienda y las categorías de productos.
- CartWidget: muestra el icono del carrito y la cantidad de productos.
- MainLayout: estructura compartida que mantiene la Navbar visible en todas las rutas.
- ItemListContainer: gestiona la carga y filtrado de productos.
- ItemList: recorre la lista de productos.
- Item: muestra cada producto y permite acceder a su vista de detalle.
- ItemDetailContainer: obtiene el producto correspondiente mediante su ID.
- ItemDetail: muestra la información del producto.
- ItemCount: permite seleccionar cantidades según el stock.
- getProductById.js: obtiene un producto por su ID.
- asyncMock.js: contiene los productos de prueba y simula la carga de datos mediante promesas.

## Evidencias de implementación

### Navbar y CartWidget
Implementados en `src/components/Navbar.jsx` y `src/components/CartWidget.jsx`.

### Props
`App.jsx` envía la prop `greeting` a `ItemListContainer.jsx`, que muestra el mensaje de bienvenida.

### Listado dinámico de productos
Se utilizan `useEffect`, `useState` y `async/await` para cargar los productos simulando una API. Luego, `ItemList.jsx` los recorre con `.map()` y `Item.jsx` muestra sus datos.

### Vista de detalle del producto

Se utiliza `ItemDetailContainer` para obtener un producto específico mediante `getProductById.js`, que devuelve una promesa. Se gestiona la carga y los posibles errores con `useEffect` y `useState`.

`ItemDetail` recibe el producto mediante props y muestra su información. Además, `ItemCount` permite seleccionar la cantidad deseada sin superar el stock disponible.

## Navegación con React Router DOM

Se utiliza BrowserRouter, Routes, Route, Link, NavLink y Outlet para implementar la navegación entre las diferentes vistas.

Las rutas implementadas son:

- /: página principal con el listado de productos.
- /category/:id: listado de productos filtrados por categoría.
- /item/:id: vista de detalle de cada producto.
- *: página NotFound para rutas inexistentes.

Se utiliza useParams para recuperar los parámetros dinámicos de las URL y mostrar el contenido correspondiente.

## Instalación y ejecución

1. Clonar el repositorio:

git clone https://github.com/cuestaagus/ecommerce-pasteleria.git

2. Entrar en la carpeta del proyecto:

cd ecommerce-pasteleria

3. Instalar las dependencias:

npm install

4. Iniciar el servidor de desarrollo:

npm run dev

5. Abrir en el navegador la dirección que indique la terminal, normalmente http://localhost:5173