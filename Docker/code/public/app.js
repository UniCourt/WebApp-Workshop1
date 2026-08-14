const myPromise = new Promise((resolve, reject) => {
  resolve("hello World");
});

myPromise
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

// async function returnPromise() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Promise executing");
//       resolve("World");
//     }, 1000);
//   });
// }

// async function executeFunction() {
//   const newData = "Hello";
//   const getPromise = await returnPromise();
//   console.log(newData);
//   console.log(getPromise);
// }


function returnData() {
  console.log("Function executing");
  return "World";
}

function executeFunction() {
  const newData = "Hello";
  const getData = returnData();

  console.log(newData);
  console.log(getData);
}


executeFunction();