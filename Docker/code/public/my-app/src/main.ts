import "./style.css";
type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  const app = document.querySelector<HTMLDivElement>("#app");

  if (app) {
    app.innerHTML = `
      <div class="container">
        <div class="card">
          <h1>Person Details</h1>

          <div class="details">
            <div class="detail">
              <span>First Name</span>
              <strong>${person.firstName}</strong>
            </div>

            <div class="detail">
              <span>Last Name</span>
              <strong>${person.lastName}</strong>
            </div>

            <div class="detail">
              <span>ID</span>
              <strong>${person.id}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

printPerson(person);