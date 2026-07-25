import Link from "next/link";

export default async function PostsList() {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
    const posts = await res.json();
    return (
        <div className="flex flex-wrap flex-col gap-3 p-4 border rounded shadow">
            {posts.map((p) => (

                <p key={p.id} className=" flex p-3  text-gray-600 flex-col justify-center items-start gap-4 border-2 border-gray-400">
                    
            <p >{p.id}.{p.title}</p>
                </p>
            )
            )}
        </div>
    )

}