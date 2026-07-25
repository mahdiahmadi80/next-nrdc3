import Image from "next/image";
export default async function ProductDetails({ productId }) {
    const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
    const product = await res.json();
    return (
        <div className="flex flex-wrap flex-col items-center p-4 border rounded shadow">
            <Image src={product.image} alt={product.title} width={200} height={200}/>
            <h2 className="text-xl font-bold">{product.title}</h2>
            <p className="text-green-600 text-lg">{product.price} $</p>
            <p className="text-gray-600">{product.description}</p>
         
        </div>
    );
}