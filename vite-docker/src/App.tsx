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

function App() {
  return (
    <div>
      <h1>Person Details</h1>

      <p>First Name: {person.firstName}</p>
      <p>Last Name: {person.lastName}</p>
      <p>ID: {person.id}</p>
    </div>
  );
}

export default App;