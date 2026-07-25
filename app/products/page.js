import Link from "next/link"
import { Suspense } from "react"
import ProductsList from "./_components/product-list"

export default async function Products() {
    return (
        <div className="flex flex-row flex-wrap justify-center items-center gap-4">
            <Suspense fallback={<p>لطفا منتظر بمانید......</p>} >
                <ProductsList  />
            </Suspense>
        </div>
    )

}