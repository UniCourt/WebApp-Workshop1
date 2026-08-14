function returnPromise() {
  return new Promise((resolve) => {
    console.log("Promise executing");
    resolve("World");
  });
}

function executeFunction() {
  const newData = "Hello";
  const getPromise = returnPromise();

  console.log(newData);
  console.log(getPromise);
}

executeFunction();