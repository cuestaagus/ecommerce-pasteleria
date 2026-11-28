
export const products = [
  {
    id: 1,
    name: "Cookies con chips de chocolate",
    price: 4.5,
    category: "Cookies",
    img: "https://placehold.co/300x200?text=Cookies",
    stock: 12,
    description: "Cookies artesanales con chips de chocolate."
  },
  {
    id: 2,
    name: "Alfajores de maicena",
    price: 5,
    category: "Alfajores",
    img: "https://placehold.co/300x200?text=Alfajores",
    stock: 8,
    description: "Alfajores caseros rellenos de dulce de leche."
  },
  {
    id: 3,
    name: "Budín de limón",
    price: 6.5,
    category: "Budines",
    img: "https://placehold.co/300x200?text=Budin",
    stock: 5,
    description: "Budín esponjoso con un toque de limón."
  },
  {
    id: 4,
    name: "Torta de chocolate",
    price: 18,
    category: "Tortas",
    img: "https://placehold.co/300x200?text=Torta",
    stock: 3,
    description: "Torta casera de chocolate y nueces."
  },
  {
    id: 5,
    name: "Cookies de avena",
    price: 4,
    category: "Cookies",
    img: "https://placehold.co/300x200?text=Avena",
    stock: 10,
    description: "Cookies de avena y miel."
  },
  {
        id: 6,
        name: "Alfajores de chocolate",
        price: 5.5,
        category: "Alfajores",
        img: "https://placehold.co/300x200?text=Alfajores+Chocolate",
        stock: 7,
        description: "Alfajores artesanales bañados en chocolate."
    },
    {
        id: 7,
        name: "Budín marmolado",
        price: 7,
        category: "Budines",
        img: "https://placehold.co/300x200?text=Budin+Marmolado",
        stock: 6,
        description: "Budín casero de vainilla y chocolate."
    },
    {
        id: 8,
        name: "Torta de ricota",
        price: 16,
        category: "Tortas",
        img: "https://placehold.co/300x200?text=Torta+Ricota",
        stock: 4,
        description: "Torta de ricota suave y cremosa."
    }
];

export const getProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products);
        }, 2000);
    });
};

export const categories = [
    ...new Set(products.map((product) => product.category))
];