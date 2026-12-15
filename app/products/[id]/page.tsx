'use client';
import {useParams} from "next/navigation";
import {Product} from "@/app/types/index";
import {DemoProducts} from "@/app/data/products";   
import Navbar from "@/app/components/Navbar";
import {useAppDispatch} from "@/app/store/hook";
import {addToCart} from "@/app/store/slices/cartSlice";

export default function ProductDetailPage() {
    const params = useParams();
    const dispatch = useAppDispatch();

    const productId = Number(params.id);
    const product = DemoProducts.find(p => p.id === productId) || null;

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-100">
                <Navbar />
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-2xl font-bold">Product not found</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">  

            <Navbar />
        
        <div>
            <div>
                <span>{product.category}</span>
                <h1>{product.name}</h1>
                <p>${product.price.toFixed(2)}</p>
                <p>{product.description}</p>
                <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>

            </div>
        </div>

        
        
        
        
        </div>
            )
        }       