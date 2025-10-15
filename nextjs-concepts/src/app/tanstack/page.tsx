"use client";
import Tanstack from "../../../lib/tanstack";
export default function TanstackPage() {
      const users =Tanstack();
  return (

    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold text-center">
        Next.js Concepts <br /> Data Fetching using Tanstack Query
      </h1>
        { users.map(() => (
          <div key={users.id} className="p-4 border rounded shadow-md w-full max-w-xl">
            <h2 className="text-2xl font-semibold mb-2">{users.name}</h2>
            <p className="text-gray-700">{users.email}</p>
          </div>))}
    </div>
  );
}
