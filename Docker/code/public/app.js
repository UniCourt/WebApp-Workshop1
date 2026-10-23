/*async function returnPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Promise executing");
      resolve("World");
    }, 6000);
  });
}

async function executeFunction() {
  const newData = "Hello";
  const getPromise = await returnPromise();
  console.log(newData);
  console.log(getPromise);
}

executeFunction();

*/
function returnData() {
  console.log("Getting data");
  return "World";
}

function executeFunction() {
  const newData = "Hello";
  const getData = returnData();

  console.log(newData);
  console.log(getData);
}

executeFunction();
