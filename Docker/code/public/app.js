
function returnData() {
    console.log("promise executing");
    return "World";
}

function executeFunction() {
    const newData = "Hello";
    const getData = returnData();

    console.log(newData);
    console.log(getData);
}

executeFunction();