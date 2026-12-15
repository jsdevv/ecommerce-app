'use client';

import Link from "next/link";
import {useRouter} from "next/navigation";
import {useAppDispatch, useAppSelector} from "@/app/store/hook";
import {selectTotalQuantity} from "@/app/store/slices/cartSlice";
import {logout} from "@/app/store/slices/authSlice";
import { ShoppingCart, Store } from "lucide-react";

export default function Navbar() {
    const totalQuantity = useAppSelector(selectTotalQuantity);
    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleLogout = () => {
        document.cookie = "token=; path=/; max-age=0"; 
        dispatch(logout());
        router.push("/login");
        router.refresh();
    }

    return(
        <header className ="sticky top-0 z-10 border-b border-gray-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-6xl item- center justify-between px-4 py-4">
                <Link href="/products" className="flex items-center gap-2 text-lg font-bold text-blue-600">
                <Store className="h-6 w-6" />
                ShopNext
                </Link>

                <nav className="flex items-center gap-6">
                    <Link href = "/products" className="text-sm font-medium text-gray-700 hover:text-blue-600">Products</Link>
                    <Link href = "/cart" className="relative text-sm font-medium text-gray-700 hover:text-blue-600">
                    <ShoppingCart className="h-5 w-5" />
                    <span>Cart</span>
                    {totalQuantity > 0 && (
                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                        {totalQuantity}
                        </span>
                    )}
                    </Link>
                    <button onClick={handleLogout} className="text-sm font-medium text-gray-700 hover:text-blue-600">Logout</button>
                </nav>

            </div>

        </header>
    )

}

