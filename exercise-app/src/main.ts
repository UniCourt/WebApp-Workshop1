type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  return `
    <div style="font-family: Arial; padding: 20px;">
      <h1>Person Details</h1>
      <p><b>First Name:</b> ${person.firstName}</p>
      <p><b>Last Name:</b> ${person.lastName}</p>
      <p><b>ID:</b> ${person.id}</p>
    </div>
  `;
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 13,
};

document.querySelector<HTMLDivElement>('#app')!.innerHTML = printPerson(person);