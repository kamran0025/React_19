"use server";

type ActionState = {
  success: boolean;
  message: string;
  cartCount: number;
};

export async function addToCart(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {

  const productId = formData.get("productId") as string;

  await new Promise((res) => setTimeout(res, 1000)); // Simulate delay

  console.log("KAmran")

  if (!productId) {
    return {
      success: false,
      message: "No product selected.",
      cartCount: prevState.cartCount,
    };
  }

  return {
    success: true,
    message: `Product ${productId} added to cart!`,
    cartCount: prevState.cartCount + 1,
  };
}
