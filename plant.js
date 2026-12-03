export async function getPlants(searchInput = "", category = "", sorting = "") {
  try {
    let rs = await fetch("./data.json");
    if (!rs.ok) {
      throw new Error("error occured when getting data");
    }

    // see if data is already setted in localStorage
    let local = localStorage.getItem("plants");

    let data = await rs.json();

    if (local !== null) {
      let dt = JSON.parse(local);

      let filtred = dt.filter((p) => {
        const matchesSearch = p.name
          .toLowerCase()
          .includes(searchInput.toLowerCase());

        // If category is empty (""), return true; otherwise, check for an exact match
        const matchesCategory = category === "" || p.category === category;

        return matchesSearch && matchesCategory;
      });
      if (sorting !== "") {
        sortTheArray(filtred, sorting);
      }

      return filtred;
    } else {
      console.log("data not exists");

      localStorage.setItem("plants", JSON.stringify(data.plants));

      return data.plants.filter((p) => p.name.includes(searchInput));
    }
  } catch (e) {
    console.log(e.message);
  }
}

function sortTheArray(arr, sortOption) {
  switch (sortOption) {
    case "a-z":
      arr.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "z-a":
      arr.sort((a, b) => b.name.localeCompare(a.name));
      break;

    case "priceAsc":
      arr.sort((a, b) => a.price - b.price);
      break;

    case "priceDesc":
      arr.sort((a, b) => b.price - a.price);
      break;

    case "qty":
      arr.sort((a, b) => b.quantity - a.quantity);
      break;

    default:
      break;
  }
}

export async function kpis() {
  const data = await getPlants();

  let references = data.filter((plant) => plant.quantity > 0).length;

  let stock = data.reduce((acc, plant) => {
    return acc + plant.quantity;
  }, 0);

  let stockValue = data.reduce((acc, plant) => {
    return acc + plant.quantity * plant.price;
  }, 0);

  return { references, stock, stockValue };
}

export async function updateLocalStorage(data) {
  localStorage.setItem("plants", JSON.stringify(data));
}

export async function deletePlantById(id) {
  const data = await getPlants();
  let newarr = data.filter((p) => p.id !== id);
  console.log(newarr);
  await updateLocalStorage(newarr);
}

export async function getPlantById(id) {
  let data = await getPlants();

  let plant = data.find((plant) => plant.id === id);

  return plant;
}

export async function updatePlant(plant) {
  let data = await getPlants();

  const index = data.findIndex((p) => p.id === plant.id);

  if (index !== -1) {
    data.splice(index, 1, plant);
    await updateLocalStorage(data);
  }
}
