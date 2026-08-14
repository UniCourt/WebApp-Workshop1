type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <h1>Person Details</h1>
    <p>First Name: ${person.firstName}</p>
    <p>Last Name: ${person.lastName}</p>
    <p>ID: ${person.id}</p>
  `;
}