const http = require('http');
const fs = require('fs');
const url = require('url');


const server = http.createServer((req,res) => {
    const date = new Date();
    fs.appendFile("ulogdata",`${date,url.path}:New request received`
        ,(err)=>{
            console.log(err)
        }
    );
    switch(url.pathname){
        case '/':
            res.end("Welcome home page")
            break;
        case '/about':
            res.end("Welcome to About us Page");
            break;
        case '/contact-us':
            res.end("Welcome to conatct us page");
            break;
        default:
            console.log("Defualt view");
    }
    res.end("Welcome to Node.js Server");
});

server.listen(8000,'localhost',(err) =>{
    if(err) console.log(err);
    console.log("Server is listening")
});