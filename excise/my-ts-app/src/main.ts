type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  const app = document.querySelector<HTMLDivElement>("#app");

  if (app) {
    app.innerHTML = `
      <h1>Hello, ${person.firstName} ${person.lastName}</h1>
      <p>ID: ${person.id}</p>
    `;
  }

  console.log(person);
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

printPerson(person);