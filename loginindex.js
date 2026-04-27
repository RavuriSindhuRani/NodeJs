var http = require('http');
var data = require('./users');
var userslist = data.getUsers();
const server = http.createServer((req,res)=>{
    res.setHeader("content-type","appilication/json");
    if(req.url == "/users" && req.method == "GET"){
        res.end(JSON.stringify(userslist));
    }
    else if(req.url == "/registration" && req.method == "POST"){
        let user = "";
        req.on('data',(chunk)=>{
            user +=chunk;
        })
        req.on('end',()=>{
            userslist.push(JSON.parse(user));
            res.end(JSON.stringify({"message":"registration successful"}));
        })
    }
    else if(req.url == "/login" && req.method == "POST"){
        let user = "";
        req.on('data',(chunk)=>{
            user +=chunk;
        })
        req.on('end',()=>{
            user = JSON.parse(user);
            var reguser = userslist.find((u)=> u.username == user.username);
            if(reguser){
                if(reguser.password == user.password){
                    res.end(JSON.stringify({"message":"login success"}));
                }
                else{
                    res.end(JSON.stringify({"message":"username or password incorrect"}));
                }
            }
            else{
                res.end(JSON.stringify({"message":"user not found"}));
            }
            });
        }
        else{
            res.end(JSON.stringify({"message":"route not found"}));
        }  

    });

    var port = 3000;
    server.listen(port,()=>{
        console.log(`server running at http://localhost:${port}/`);
    });

        
    

