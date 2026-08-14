type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  console.log(person);
  
  const personElement = document.querySelector<HTMLDivElement>("#person");

  if (personElement) {
    personElement.innerHTML = `
      <h1>${person.firstName} ${person.lastName}</h1>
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