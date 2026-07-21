const fs=require('fs');
fs.unlink('demo-2.html', (err)=>{
    if(err){
        console.log(err)
    }else{
        console.log('file deleted successfully')
    }
});
