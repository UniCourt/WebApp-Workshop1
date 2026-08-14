type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  console.log(person);
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

printPerson(person);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <h1>Personal Information</h1>
  <p>Name: ${person.firstName} ${person.lastName}</p>
  <p>ID: ${person.id}</p>
`;