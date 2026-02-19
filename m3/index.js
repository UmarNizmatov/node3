//masala 3
const url = "https://example.com/api/students?id=1&name=Ali";
console.log("URL:", url);
const parsedUrl = new URL(url);
console.log("Protocol:", parsedUrl.protocol);
console.log("Hostname:", parsedUrl.hostname);
console.log("Pathname:", parsedUrl.pathname);
console.log("Query Object:", Object.fromEntries(parsedUrl.searchParams));
console.log("Search Params:", parsedUrl.searchParams.toString());
