'use client';

import Link from 'next/link';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  ImageOff,
} from 'lucide-react';
import  Navbar  from '@/app/components/Navbar';
import { useAppDispatch, useAppSelector } from '@/app/store/hook';
import {
  selectCartItems,
  selectTotalQuantity,
  selectTotalAmount,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from '@/app/store/slices/cartSlice';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectTotalQuantity);
  const totalAmount = useAppSelector(selectTotalAmount);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          {cartItems.length > 0 && (
            <button
              onClick={() => dispatch(clearCart())}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
            <ShoppingBag className="mb-3 h-12 w-12 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-800">
              Your cart is empty
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add some items from the catalog to get started.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Cart Items List */}
            <div className="space-y-4 lg:col-span-2">
              {cartItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                  

                    <div>
                      <Link
                        href={`/products/${product.id}`}
                        className="font-semibold text-gray-800 hover:text-blue-600"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm font-medium text-gray-500">
                        ${product.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity & Remove Controls */}
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-lg border border-gray-300">
                      <button
                        onClick={() => dispatch(decreaseQuantity(product.id))}
                        aria-label="Decrease quantity"
                        className="p-2 text-gray-600 hover:bg-gray-100"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-3 text-sm font-semibold text-gray-800">
                        {quantity}
                      </span>
                      <button
                        onClick={() => dispatch(increaseQuantity(product.id))}
                        aria-label="Increase quantity"
                        className="p-2 text-gray-600 hover:bg-gray-100"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <span className="w-20 text-right font-bold text-gray-900">
                      ${(product.price * quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() => dispatch(removeFromCart(product.id))}
                      aria-label="Remove item"
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary (Derived Totals) */}
            <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-3 border-b border-gray-100 pb-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span className="font-semibold text-gray-900">
                    {totalQuantity}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-base font-bold text-gray-900">
                <span>Total Amount</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>

              <button
                onClick={() => {
                  alert('Order placed successfully!');
                  dispatch(clearCart());
                }}
                className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}