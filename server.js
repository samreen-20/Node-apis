var http=require('http')
var products=require('./product')
const server=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json');
    var productList=products.get();
if(req.url=="/home"&&req.method=="GET"){
    res.end("welcomehome")
}
else if(req.url=="/product"&&req.method=="GET"){
    res.end(JSON.stringify(productList))
}
else if(req.url=="/addProduct" && req.method=="POST"){
    let newproduct="";
    req.on('data',(chunk)=>{
        newproduct+=chunk;
    })
    req.on('end',()=>{
        productList.push(JSON.parse(newproduct));
        res.end("product added successfully")
    })
}
else if(req.url.startsWith("/deleteproduct/")&& req.method=="DELETE"){
    const id=req.url.split('/')[2];
    const index=productList.findIndex(e=>e.productId==id);
    if(index!=-1){
        productList.splice(index,1)
        res.end("element deleted")
    }else{
        res.end("product not founded")
    }
}
else if(req.url.startsWith("/updateproduct/")&&req.method=="PUT"){
    const id=req.url.split('/')[2];
    let productobject="";
    req.on('data',(chunk)=>{
            productobject+=chunk;

        });
         req.on('end', () => {

            const index=productList.findIndex(e=>e.productId==id);
                    const updatedProduct = JSON.parse(productobject);
    if(index!=-1){
        productList.splice(index,1,updatedProduct)
       res.end("product updated successfully");
        
    }else{
        res.end("product not founded")
    }
      })
      
}

})
    //res.end("welcome to nodejs")

/*if(req.url=="/home"&&req.method=="GET"){
    res.end("welcomehome")
}
else if(req.url=="/products"&&req.method=="GET"){
    res.end("you will receive products soon")
}
else if(req.url=="/addProduct"&&req.method=="POST"){
    res.end("you can add products later")
}
})*/

var port=4300;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})