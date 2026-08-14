import "./style.css";

type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person): void {
  console.log(person);

  const nameElement =
    document.querySelector<HTMLHeadingElement>("#person-name");

  const idElement =
    document.querySelector<HTMLParagraphElement>("#person-id");

  const outputElement =
    document.querySelector<HTMLPreElement>("#output");

  if (nameElement) {
    nameElement.textContent =
      `${person.firstName} ${person.lastName}`;
  }

  if (idElement) {
    idElement.textContent = `ID: ${person.id}`;
  }

  if (outputElement) {
    outputElement.textContent =
      `Person {\n` +
      `  firstName: "${person.firstName}",\n` +
      `  lastName: "${person.lastName}",\n` +
      `  id: ${person.id}\n` +
      `}`;
  }
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

printPerson(person);

const printButton =
  document.querySelector<HTMLButtonElement>("#print-button");

printButton?.addEventListener("click", () => {
  printPerson(person);
});
