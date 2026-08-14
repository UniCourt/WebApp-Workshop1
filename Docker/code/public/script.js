// const myPromise = new Promise((resolve, reject) => {
//   resolve("hello World");
//         reject("cant be accessed",400);
// });

// myPromise.then((res) => {
//   console.log(res);
// })
// .catch((err) => { console.error(err); });

//======================================================
 function returnPromise() {
  return new Promise((resolve) => {
      console.log("Promise executing");
      resolve("World");
  });
}

async function executeFunction() {
  const newData = "Hello";
  const getPromise =  returnPromise();
  console.log(newData);
  console.log(getPromise);
}

executeFunction();
