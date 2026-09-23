//const fs= required('fs")
//console.add()
import fs from 'fs'
console.log("Synchronous Task")
setTimeout(()=>{
    console.log("Set Time Out");
},2000)
setInterval(()=>{
console.log("Set Interval")
},2000)
fs.writeFile("notes.txt", "Hello ELCE-A", (err)=>{
    if (err){
        console.log(err);
        return
    }
    console.log("file has been written successfully")
})
setImmediate(()=>{
    console.log("Set Immediate");
})
console.log("another async task")