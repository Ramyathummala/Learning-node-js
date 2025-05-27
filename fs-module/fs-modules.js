// this is read file
const fs=require("fs");
fs.readFile("file.txt","utf8",(err, data) =>{
  if(err){
      console.log(err);
  } console.log(data)
})


// this is create file

// 

const content="iam writing dynamic content";
fs.writeFile("demo.txt", content, (err)=>{
    if(err){
        console.log(err)
    }
    console.log("file content is seccessful")
})


// file name changed

fs.rename("demo.txt",demo-1.)


// fs.unlink("demo.js", "utf8", (err,data)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log("file deleted ")
// })