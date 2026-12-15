import {Product} from "@/app/types/index";

export const DemoProducts: Product[] = [
    {
        id: 1,
        name: "Product 1",
        description: "This is the description for Product 1.",
        price: 19.99,
        category: "Category 1",
        rating: {
            rate: 4.5,
            count: 10,
        },
        imageUrl: "/images/product1.jpg",
    },
    {
        id: 2,
        name: "Product 2",
        description: "This is the description for Product 2.",
        price: 29.99,
        category: "Category 2",
        rating: {
            rate: 4.0,
            count: 5,
        },
        imageUrl: "/images/product2.jpg",
    },
    {
        id: 3,
        name: "Product 3",
        description: "This is the description for Product 3.",
        price: 39.99,
        category: "Category 3",
        rating: {
            rate: 4.2,
            count: 8,
        },
        imageUrl: "/images/product3.jpg",
    },
    {   id: 4,
        name: "Product 4",
        description: "This is the description for Product 4.",
        price: 49.99,
        category: "Category 4",
        rating: {
            rate: 4.1,
            count: 6,
        },
        imageUrl: "/images/product4.jpg",
    },
    {
        id: 5,
        name: "Product 5",
        description: "This is the description for Product 5.",
        price: 59.99,
        category: "Category 5",
        rating: {
            rate: 4.3,
            count: 7,
        },
        imageUrl: "/images/product5.jpg",
    },
    {   id: 6,
        name: "Product 6",
        description: "This is the description for Product 6.",              
        price: 69.99,
        category: "Category 6",
        rating: {
            rate: 4.4,
            count: 9,
        },
        imageUrl: "/images/product6.jpg",
    },
];