const http = require("http")

const server = http.createServer()

server.on("request",(req,res)=>{
    const pathname = req.url;
    console.log(pathname)

    if(pathname=='/')
    {
        res.write("This is the main page ")
        res.end()
        return;
    }
    if(pathname=='/home')
    {
        res.write("This is the home ")
        res.end()
        return;
    }

    res.write("404 not found ")
    res.end();
})

server.listen(3000,()=>
   { console.log("Server running on port 3000");}
)