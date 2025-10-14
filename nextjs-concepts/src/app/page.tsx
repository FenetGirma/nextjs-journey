import { fetching } from "../../lib/data";
type posts = {
  id: number;
  title: string;
  body: string;
};

export default async function Home() {
  const posts = await fetching();
  return (
  
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold text-center">
        Next.js Concepts <br /> Data Fetching using fetch() function
      </h1>

      {
        posts.map((posts:posts)=> (
          <div key={posts.id} className="p-4 border rounded shadow-md w-full max-w-xl">
            <h2 className="text-2xl font-semibold mb-2">{posts.title}</h2>
            <p className="text-gray-700">{posts.body}</p>
          </div>
        ) )
      }
      {/* {array.map((item) => (
    <WrapperElement key={item.id}>
      {item.property1}
      {item.property2}
    </WrapperElement>))
}
 */}
{/* react requires an id for each item in a list so it's easy to track when it is modified or deleted */}
    </div>
  );
}
