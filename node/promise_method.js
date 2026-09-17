//Promises method
const promise1 = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        const user = {
            id: 1,
            name: "Nandika",
            age: 18
        };
        resolve(user);
    }
    else {
        reject(new Error("Operation is failed"));
    }
});

const promise2 = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        const user = {
            id: 1,
            name: "Vartika",
            age: 19
        };
        resolve(user);
    }
    else {
        reject(new Error("Operation is failed"));
    }
});

// const PromisesAll = [promise1, promise2];

// Promise.all(PromisesAll).then((result) => {
//     console.log(result);
// })
//     .catch((error) => {
//         console.log(error.message);
//     })


  //race, allsettled
//  const Promisesall = [promise1, promise2];

// Promise.allSettled(Promisesall).then((result) => {
//     console.log(result);
// })
//     .catch((error) => {
//         console.log(error.message);
//     })
 

//any
//     const Promisesall = [promise1, promise2];

// Promise.any(Promisesall).then((result) => {
//     console.log(result);
// })
//     .catch((error) => {
//         console.log(error.message);
//     })


Promise.any([promise1, promise2])
.then[(response)=>{
    return response
}]
.then((result) => {
    console.log(result);
})
.catch((error) => {
 console.log(error.message);
    })
