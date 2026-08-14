import "./style.css";

type Satellite = {
  id: number;
  name: string;
  agency: string;
  mission: string;
  status: string;
};

let satellites: Satellite[] = [
  {
    id: 1,
    name: "Chandrayaan-3",
    agency: "ISRO",
    mission: "Lunar Exploration",
    status: "Completed",
  },
  {
    id: 2,
    name: "Aditya-L1",
    agency: "ISRO",
    mission: "Solar Observation",
    status: "Operational",
  },
  {
    id: 3,
    name: "Mangalyaan",
    agency: "ISRO",
    mission: "Mars Exploration",
    status: "Completed",
  },
  {
    id: 4,
    name: "Chandrayaan-1",
    agency: "ISRO",
    mission: "Lunar Exploration",
    status: "Completed",
  },
  {
    id: 5,
    name: "Chandrayaan-2",
    agency: "ISRO",
    mission: "Lunar Exploration",
    status: "Operational",
  },
  {
    id: 6,
    name: "RISAT-2B",
    agency: "ISRO",
    mission: "Earth Observation",
    status: "Operational",
  },
  {
    id: 7,
    name: "Cartosat-3",
    agency: "ISRO",
    mission: "Earth Mapping",
    status: "Operational",
  },
  {
    id: 8,
    name: "EOS-06",
    agency: "ISRO",
    mission: "Earth Observation",
    status: "Operational",
  },
  {
    id: 9,
    name: "INSAT-3DS",
    agency: "ISRO",
    mission: "Weather Observation",
    status: "Operational",
  },
  {
    id: 10,
    name: "GSAT-24",
    agency: "ISRO",
    mission: "Communication",
    status: "Operational",
  },
  {
    id: 11,
    name: "GSAT-7",
    agency: "ISRO",
    mission: "Communication",
    status: "Operational",
  },
  {
    id: 12,
    name: "Oceansat-2",
    agency: "ISRO",
    mission: "Ocean Observation",
    status: "Completed",
  },
  {
    id: 13,
    name: "Resourcesat-2",
    agency: "ISRO",
    mission: "Resource Mapping",
    status: "Completed",
  },
  {
    id: 14,
    name: "RISAT-1",
    agency: "ISRO",
    mission: "Radar Imaging",
    status: "Completed",
  },
  {
    id: 15,
    name: "AstroSat",
    agency: "ISRO",
    mission: "Astronomical Observation",
    status: "Operational",
  },
];

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <div class="container">

      <h1>🛰️ SatTrack</h1>

      <p class="subtitle">
        Satellite Mission Explorer
      </p>

      <div class="add-section">

        <h2>➕ Add Satellite</h2>

        <input
          type="text"
          id="name"
          placeholder="Satellite Name"
        />

        <input
          type="text"
          id="agency"
          placeholder="Agency"
        />

        <input
          type="text"
          id="mission"
          placeholder="Mission"
        />

        <select id="status">
          <option value="Operational">Operational</option>
          <option value="Completed">Completed</option>
        </select>

        <button id="addSatellite">
          Add Satellite
        </button>

      </div>

      <input
        type="text"
        id="search"
        placeholder="Search satellite..."
      />

      <div
        id="satellite-list"
        class="satellite-grid"
      ></div>

    </div>
  `;

  const searchInput =
    document.querySelector<HTMLInputElement>("#search");

  const satelliteList =
    document.querySelector<HTMLDivElement>("#satellite-list");

  const nameInput =
    document.querySelector<HTMLInputElement>("#name");

  const agencyInput =
    document.querySelector<HTMLInputElement>("#agency");

  const missionInput =
    document.querySelector<HTMLInputElement>("#mission");

  const statusInput =
    document.querySelector<HTMLSelectElement>("#status");

  const addButton =
    document.querySelector<HTMLButtonElement>("#addSatellite");

  function displaySatellites(data: Satellite[]) {
    if (!satelliteList) {
      return;
    }

    satelliteList.innerHTML = data
      .map(
        (satellite) => `
          <div class="satellite-card">

            <h2>
              🛰️ ${satellite.name}
            </h2>

            <p>
              <strong>Agency:</strong>
              ${satellite.agency}
            </p>

            <p>
              <strong>Mission:</strong>
              ${satellite.mission}
            </p>

            <p>
              <strong>Status:</strong>
              ${satellite.status}
            </p>

            <button
              class="delete-button"
              data-id="${satellite.id}"
            >
              🗑️ Delete
            </button>

          </div>
        `
      )
      .join("");

    const deleteButtons =
      document.querySelectorAll<HTMLButtonElement>(
        ".delete-button"
      );

    deleteButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.dataset.id);

        satellites = satellites.filter(
          (satellite) => satellite.id !== id
        );

        displaySatellites(satellites);
      });
    });
  }

  displaySatellites(satellites);

  searchInput?.addEventListener("input", () => {
    const searchText =
      searchInput.value.toLowerCase();

    const filteredSatellites =
      satellites.filter((satellite) =>
        satellite.name
          .toLowerCase()
          .includes(searchText)
      );

    displaySatellites(filteredSatellites);
  });

  addButton?.addEventListener("click", () => {
    const name =
      nameInput?.value.trim() || "";

    const agency =
      agencyInput?.value.trim() || "";

    const mission =
      missionInput?.value.trim() || "";

    const status =
      statusInput?.value || "Operational";

    if (!name || !agency || !mission) {
      alert("Please fill all fields.");
      return;
    }

    const newSatellite: Satellite = {
      id: Date.now(),
      name: name,
      agency: agency,
      mission: mission,
      status: status,
    };

    satellites.push(newSatellite);

    displaySatellites(satellites);

    if (nameInput) {
      nameInput.value = "";
    }

    if (agencyInput) {
      agencyInput.value = "";
    }

    if (missionInput) {
      missionInput.value = "";
    }

    if (statusInput) {
      statusInput.value = "Operational";
    }
  });
}