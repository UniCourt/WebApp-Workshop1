type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  const element = document.getElementById("person");

  if (element) {
    element.innerHTML = `
      <h2>${person.firstName} ${person.lastName}</h2>
      <p>ID: ${person.id}</p>
    `;
  }
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

printPerson(person);