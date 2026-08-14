function returnData() {
    console.log("Promise executing");
    return "World";
}

function executeFunction() {
    const newData = "Hello";
    const getPromise = returnData();

    console.log(newData);
    console.log(getPromise);
}

executeFunction();