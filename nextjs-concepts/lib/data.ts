// fetch(input: RequestInfo, init?: RequestInit): Promise<Response>
// input is the request url or request object and init is an option configuration object that is used to customize the request like method, header, cookies, body,etc.
// the return type is a promise that resolves to a response object which contains the response data and other information like status code, headers, etc.
export async function fetching(){
 const data = await fetch("https://jsonplaceholder.typicode.com/posts/");
 const json = await data.json();
    return json;
}
// method is a string that specifies the HTTP method to be used for the request like GET, POST, PUT, DELETE, etc.
// headers is an object that contains the request headers like Content-Type, Authorization, etc.