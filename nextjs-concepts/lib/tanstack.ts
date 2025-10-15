import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
const fetching = async() =>{
    const data = await fetch("https://jsonplaceholder.typicode.com/users/");
    const json = await data.json();
    return json;
}
export default function Tanstack(){   

  const {data, isPending} = useSuspenseQuery({
    queryKey: ['users'],
    queryFn: fetching   
    

  });
  return data 
 
}