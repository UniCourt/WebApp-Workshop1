const myPromise = new Promise((resolve, reject) => {
  resolve("hello World");
});

myPromise.then((res) => {
  console.log(res);
});