var http = require('http');
const { json } = require('stream/consumers');
var data = require('./products');
var productsList = data.getproducts();
const server = http.createServer((req,res) => {
    res.setHeader("content-type","appilication/json")
    if(req.url == "/hello" && req.method == "GET"){
        res.end("Hello World!..");
    }
    else if(req.url == "/products" && req.method == "GET"){
        res.end(JSON.stringify(productsList));
    }
    else if(req.url == "/addproducts" && req.method == "POST"){
        let newproduct = "";
        req.on('data',(chunk) => {
            newproduct += chunk;
        })
        req.on('end', ()=>{
            productsList.push(JSON.parse(newproduct));
            res.end("product added! ....");
        })

    }
    else if(req.url.startsWith("/products") && req.method == "DELETE") {
        var pid = req.url.split("/")[2];

        var Index = productsList.findIndex((p) => p.productId == pid);

        if(Index != -1){
            productsList.splice(Index, 1);
            res.end("delete successfully");
        }
    }
    else if(req.url.startsWith("/update") && req.method == "PUT"){
     
        var pid = req.url.split("/")[2];
       
        var Index = productsList.findIndex((p) => p.productId == pid);
        let newproduct = " ";

        req.on('data',(chunk) => {
            newproduct += chunk;
        })
         req.on('end', ()=>{
            productsList.splice(Index,JSON.parse(newproduct));
            res.end("product value Updated! ....");
        })


    }
    else{
        res.statusCode = 404;
        res.end("page not found");
    }
});
    var port = 3000;
    server.listen(port,()=>{
        console.log(`server running at http://localhost:${port}/`)



})