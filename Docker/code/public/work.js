console.log("hi")

/*const myPromise = new Promise((resolve, reject) => {
  resolve("hello World");
});

myPromise.then((res) => {
  console.log(res);
});
*/
const myPromise = new Promise((resolve, reject) => {
  reject("HELLO WORLD");
});

myPromise
  .then((res) => {
    console.log(res);
  })
  .catch((error) => {
    console.log(error);
  });