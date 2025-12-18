let myPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('Work completed!!')
//     }, 2000)
// })

let success = false;

if (success) {
    resolve("Task finished!");
} else {
    reject("Task failed!");
}



myPromise.then((message) => {
    console.log(message)
}).catch(err => {
    console.log(err)
})
