const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

    const date = new Date();
    fs.appendFileSync("log.txt", `${date} - ${req.url} visited\n`);

    let filePath = "";

    switch(req.url) {
        case "/":
            filePath = "./index.html";
            break;

        case "/about":
            filePath = "./about.html";
            break;

        case "/content":
            filePath = "./content.html";
            break;

        case "/service":
            filePath = "./service.html";
            break;

        default:
            filePath = "./404.html";
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.end("Error loading page!");
        } else {
            res.end(data);
        }
    });

});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});












// const http = require('http');
// const fs = require('fs');
// const url = require('url');


// const server = http.createServer((req,res) =>{
//     if(req == '/'){
//         res.end("Home page");
//     }else if(req == "/About"){
//         res.end("About Page");
//     }else if(req == "/Content"){
//         res.end("content Page");
//     }else if(res == "/Service Page"){
//         res.end("Service Page");
//     }else{
//         res.end("")
//     }
// })