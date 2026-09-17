const promise1 = new Promise((resolve, reject)=>{
  let success = true
  if(success){
    resolve({
        username: "Vartika", 
        location: "Ghaziabad"
    })
  }
  else{
    reject(new Error("User not Fetched"))
  }
})