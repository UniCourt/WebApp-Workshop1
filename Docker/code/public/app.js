function returnValue() {
  return "World";
}

function executeFunction() {
  const newData = "Hello";
  const getValue = returnValue();

  console.log(newData);
  console.log(getValue);
}

executeFunction();