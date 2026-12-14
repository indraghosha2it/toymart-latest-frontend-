'use client';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function BuyNowChoiceModal({ isOpen, product, onClose, onBuyOnlyThis, onBuyAllWithCart }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h3 className="text-lg font-bold text-[#172b42]">Your cart already has items</h3>
        <p className="mt-1 text-sm text-[#626b75]">
          Do you want to buy only <strong>{product?.productName || product?.name || 'this product'}</strong>, or include everything in your cart?
        </p>

        <div className="mt-5 flex flex-col gap-2">
          <button
            onClick={onBuyOnlyThis}
            className="w-full rounded-full bg-[#3279B7] py-2.5 text-sm font-semibold text-white hover:bg-[#2868a0]"
          >
            Buy only this product
          </button>

          <button
            onClick={onBuyAllWithCart}
            className="w-full rounded-full border border-[#3279B7]/30 bg-white py-2.5 text-sm font-semibold text-[#3279B7] hover:border-[#3279B7]"
          >
            Buy all products in cart + this product
          </button>

          <button
            onClick={onClose}
            className="w-full rounded-full py-2 text-xs text-[#626b75] hover:underline"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}