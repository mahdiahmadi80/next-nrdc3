import { Suspense } from "react";
import PostsList from "./_components/posts-list";
export default async function Posts() {
    return (<div className="flex flex-row flex-wrap justify-center items-center gap-4">
        <Suspense fallback={<p>در حال لود کردن پست ها لطفا منتظر بمانید....</p>}>
            <PostsList></PostsList>
        </Suspense>
    </div>
    )

}