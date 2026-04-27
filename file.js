var fs = require('fs');
var allfiles = fs.readdirSync('./');
console.log(allfiles);


fs.readFile('./index.js','utf-8',(err,data) => {
    if(err){
        console.log("error")
    }
    else{
        console.log(data)
    }
})
