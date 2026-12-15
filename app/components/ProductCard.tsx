import Link from "next/link";
import Image from "next/image";
import { Product } from "@/app/types/index";
import { useAppDispatch } from "@/app/store/hook";
import { addToCart } from "@/app/store/slices/cartSlice";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const dispatch = useAppDispatch();  

    return (
        <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-transform hover:scale-105 ">
                <div>
                    <Link href={`/products/${product.id}`}>
                    <ShoppingBag className="h-6 w-6 text-gray-500" />
                    </Link>

                </div>
                <div className="mt-4">
                    <h2 className="text-lg font-semibold">{product.name}</h2>
                    <p className="mt-1 text-gray-600">${product.price.toFixed(2)}</p>       
                </div>
                <button 
                    onClick={() => dispatch(addToCart(product))}
                    className="mt-4 w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
                >
                    Add to Cart
                </button>
        </div>
    )
}
