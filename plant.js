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
      let filtred = dt.filter((p) =>
        p.name.toLocaleLowerCase().includes(searchInput.toLocaleLowerCase())
      );

      return filtred;
    } else {
      console.log("data not exists");

      localStorage.setItem("plants", JSON.stringify(data.plants));

      return data.plants.filter((p) => p.name.contains(searchInput));
    }
  } catch (e) {
    console.log(e.message);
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
