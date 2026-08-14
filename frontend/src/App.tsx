type Person = {
  firstName: string;
  lastName: string;
  id: number;
};

function printPerson(person: Person) {
  return person;
}

const person: Person = {
  firstName: "Arun",
  lastName: "Kenjila",
  id: 12,
};

function App() {
  const personData = printPerson(person);

  return (
    <main className="app">
      <section className="profile-card">

        <div className="profile-header">
          <div className="avatar">
            {personData.firstName.charAt(0)}
          </div>

          <div>
            <span className="profile-label">PERSON PROFILE</span>
            <h1>
              {personData.firstName} {personData.lastName}
            </h1>
            <p>TypeScript & React User</p>
          </div>
        </div>

        <div className="divider"></div>

        <div className="details">

          <div className="detail-box">
            <span>FIRST NAME</span>
            <strong>{personData.firstName}</strong>
          </div>

          <div className="detail-box">
            <span>LAST NAME</span>
            <strong>{personData.lastName}</strong>
          </div>

          <div className="detail-box">
            <span>PERSON ID</span>
            <strong>#{personData.id}</strong>
          </div>

        </div>

        <button className="profile-button">
          View Profile
        </button>

      </section>
    </main>
  );
}

export default App;
