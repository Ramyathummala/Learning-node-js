const fs = require('fs');
fs.writeFile('demo-2.html', 'utf8',(err)=>{
    if(err){
        console.log(err);
    }
    console.log("file created successfully")
})

fs.writeFile('demo-3.html', 'utf8',(err)=>{
    if(err){
        console.log(err);
    }
    console.log("file created successfully")
})

const content="adding content to the file in js";

fs.writeFile('demo-2.html',content,(err)=>{
    if(err){
        console.log(err)
    }else{
         console.log('content added successfully')
    }
   
})