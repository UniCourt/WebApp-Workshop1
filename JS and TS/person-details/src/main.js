import './style.css';

document.querySelector('#app').innerHTML = `
  <div class="container">
    <h1>Person Details</h1>

    <input id="firstName" type="text" placeholder="Enter First Name">

    <input id="lastName" type="text" placeholder="Enter Last Name">

    <input id="personId" type="number" placeholder="Enter ID">

    <br><br>

    <button id="addPerson">Add Person</button>

    <div id="result"></div>
  </div>
`;

document.querySelector('#addPerson').addEventListener('click', () => {

  const firstName = document.querySelector('#firstName').value;
  const lastName = document.querySelector('#lastName').value;
  const id = document.querySelector('#personId').value;

  document.querySelector('#result').innerHTML = `
    <h2>Person Details</h2>
    <p><strong>First Name:</strong> ${firstName}</p>
    <p><strong>Last Name:</strong> ${lastName}</p>
    <p><strong>ID:</strong> ${id}</p>
  `;
});