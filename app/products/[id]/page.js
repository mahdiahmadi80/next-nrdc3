import { Suspense } from "react";
import ProductDetails from "./_components/product";

export default async function Product({ params }) {
    const { id } = await params
    return (
        <div className="flex flex-row flex-wrap justify-center items-center gap-4">
        <Suspense fallback={<h1>در حال لود کردن محصول .....</h1>}>
            <ProductDetails productId={id} />
        </Suspense>
        </div>
    );
}