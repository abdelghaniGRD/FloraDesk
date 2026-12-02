export async function getPlants() {
  try {
    let rs = await fetch("./data.json");
    if (!rs.ok) {
      throw new Error("error occured when getting data");
    }
    // see if data is already setted in localStorage
    let local = localStorage.getItem("plants");

    let data = await rs.json();

    if (local !== null) {
      console.log("data exists");
      return JSON.parse(local);
    } else {
      console.log("data not exists");

      localStorage.setItem("plants", JSON.stringify(data));

      return data;
    }
  } catch (e) {
    console.log(e.message);
  }
}

export async function kpis() {
  const data = await getPlants();

  let references = data.plants.filter((plant) => plant.quantity > 0).length;

  let stock = data.plants.reduce((acc, plant) => {
    return acc + plant.quantity;
  }, 0);

  let stockValue = data.plants.reduce((acc, plant) => {
    return acc + plant.quantity * plant.price;
  }, 0);

  return { references, stock, stockValue };
}

export async function updateLocalStorage(data) {
  localStorage.setItem("plants", JSON.stringify(data));
}
