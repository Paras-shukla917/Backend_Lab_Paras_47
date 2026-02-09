const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res) =>{
    const date = new Date();

    fs.appendFileSync("log.txt",`${date} - ${req.url} visited\n`);
    
    let filePath = "";
    switch(req.url){
        case "/":
            filePath = "./index.html";
            break;
        case "/About":
            filePath = "./About.html";
            break;
        
            default:
                filePath = "./404.html";
            }
        fs.readFile(filePath,(err,data) =>{
            if(err){
                res.end(err);
            }else{
                res.end(data);
            }
        });
});
server.listen