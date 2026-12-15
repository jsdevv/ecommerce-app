"use client";
import {useEffect, useState, useMemo} from "react";
import {Product} from "@/app/types/index";
import {DemoProducts} from "@/app/data/products";   
import {ProductCard} from "@/app/components/ProductCard";
import Navbar from "@/app/components/Navbar";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedCategory, setSelectedCategory] = useState<string>("All");

    useEffect(() => {
        const timer = setTimeout(() => {
            setProducts(DemoProducts);
            setLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []); 

    const categories = useMemo(() => {
        const uniqueCategories = new Set(products.map(product => product.category));
        return ["All", ...Array.from(uniqueCategories)];
    }, [products]);

    const filteredProducts = useMemo(() => {
        let filtered = products;        
        if (selectedCategory !== "All") {
            filtered = filtered.filter(product => product.category === selectedCategory);
        }   
        if (searchQuery.trim() !== "") {
            filtered = filtered.filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase()));
        } 
        return filtered;
    }, [products, selectedCategory, searchQuery]);

    return ( 
            <div className="min-h-screen bg-gray-100">
                <Navbar />
                <div className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">    
                        <div className="flex items-center space-x-4">
                        
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />  
                        </div>
                        <div className="flex items-center space-x-4">
                        
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="loader"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {filteredProducts.map((product) => (    
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>  
                    )}
                </div>
            </div>      
     )
}