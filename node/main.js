// Synchronus
console.log("Start")
for(let i=0; i<10; i++){
    console.log(i);

}
console.log("End");

//Asynchronus
console.log("Async start")
setTimeout(()=>{
    console.log("Hello vartika");
}, 2000)
console.log("Async end");