async function returnPromise(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('Promise executing');
            resolve("World");
        },3000)
    });
}

async function executeFunction(){
    var newData = "Hello";
    var getPromise = await returnPromise();
    var k= "JAVASCRIPT"
    console.log(newData);
    console.log(getPromise);
    console.log(k);
}

executeFunction();