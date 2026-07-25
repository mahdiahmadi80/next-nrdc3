import Image from "next/image"
import Link from "next/link"
export default async function ProductsList() {
    const res = await fetch(`https://fakestoreapi.com/products`)
    const products = await res.json()
    return (
        <div  > 
            {products.map((p, index) => (
                <div key={p.id} className=" flex p-3 m-3 flex-col justify-center items-center gap-4 border-2 border-gray-400">
<h1>کد محصول : {p.id}</h1>
                    <Image src={p.image} alt={p.title} width={200} height={200} loading="eager" />
                    <Link href = {`/products/${p.id}`}>{p.title}</Link>
                    <p>{p.price}دلار</p>
                </div>
            )
            )}
        </div>
    )
}