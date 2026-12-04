
import http from "node:http";
import {readFile, writeFile, rename} from "node:fs/promises";

const inventaryRoute= new URL("./inventary.json", import.meta.url);
const inventary = JSON.parse(await readFile(inventaryRoute, "utf8"))


function resJSON(res,data){
  res.setHeader("Content-Type","application/json");
  res.setHeader("Cache-Control", "no-store")
  res.end(JSON.stringify(data));
}





const resources = {
  "/": ["index.html", "text/html"],
  "/style.css": ["style.css", "text/css"],
  "/main.js": ["main.js", "text/javascript"]
};



const server = http.createServer(async (req, res) => {
  console.log(req.method +","+ req.url);
  const route = req.url.split("?")[0];

  if(route==="/inventary" && req.method=="GET"){
    return resJSON(res,inventary);
  }

  // if(route==="/inventary" && req.method=="POST"){
  //   try {
  //     const data = 
  //   } catch (error) {
      
  //   }
  // }

  if (req.method !== "GET" || !Object.hasOwn(resources, route)) {
    res.statusCode = 404;
    return res.end("Recurso no encontrado");
  }
  const [file, type] = resources[route];
  try {
    const url = new URL("./src/" + file, import.meta.url);
    const contenido = await readFile(url);
    res.setHeader("Content-Type", type + "; charset=utf-8");
    res.end(contenido);
  } catch {
    res.statusCode = 500;
    res.end("Error al leer el archivo");
  }

});

// console.log(server.getConnections);
// console.log(server.address);
server.listen(3000, "127.0.0.1");