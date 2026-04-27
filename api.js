var http = require('http');
const server = http.createServer((req,res) => {
    if(req.url == "/hello" && req.method=="GET"){
        res.end("Hello World!..");
    }
    else if(req.url == "/products" && req.method=="GET"){
        res.end("you will get products soon");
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