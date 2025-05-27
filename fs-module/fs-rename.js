const fs=require('fs');

fs.rename('demo.js','demo-1.html',(err)=>{
    if(err){
        console.log(err);
    }else{
        console.log('renamed successfully')
    }
});