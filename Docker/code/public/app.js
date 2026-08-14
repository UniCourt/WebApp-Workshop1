function printPerson(person) {
    var element = document.getElementById("person");
    if (element) {
        element.innerHTML = "\n      <h2>".concat(person.firstName, " ").concat(person.lastName, "</h2>\n      <p>ID: ").concat(person.id, "</p>\n    ");
    }
}
var person = {
    firstName: "Arun",
    lastName: "Kenjila",
    id: 12
};
printPerson(person);
