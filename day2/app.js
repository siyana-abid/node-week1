const fs=require("fs")

fs.writeFile("sample.txt","hello siyuuu",(err)=>{
  console.log("file created")

  fs.readFile("sample.txt","utf8",(err,data)=>{
  console.log(data)

  fs.appendFile("sample.txt"," assalamu alaikum",(err)=>{
  console.log("updated")
})
})
})
