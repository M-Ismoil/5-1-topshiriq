const promise = new Promise(function(resolve,reject){
    setTimeout(()=>resolve("Success"),2000);
})

promise
    .then(response => console.log(response))   