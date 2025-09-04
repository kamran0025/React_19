'use client';
import { addToCart } from '@/actions/addToCart';
import { useActionState } from 'react';


export default function FormWithActionState() {
 const initialState = { success: false, message: '', cartCount: 0 };

  const [state, formAction, isPending] = useActionState(addToCart, initialState);

  return (
    <form action={formAction} className="flex flex-col items-center space-y-4 p-4 border rounded-md max-w-sm mx-auto mt-10 shadow">
      <input type="hidden" name="productId" value="12345" />

      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded disabled:bg-gray-400"
        disabled={isPending}
      >
        {isPending ? 'Adding...' : 'Add to Cart'}
      </button>

      {state.message && (
        <p className={`text-sm ${state.success ? 'text-green-600' : 'text-red-600'}`}>
          {state.message}
        </p>
      )}

      <p className="text-gray-700 text-sm">🛒 Items in Cart: {state.cartCount}</p>
    </form>
  );
}
