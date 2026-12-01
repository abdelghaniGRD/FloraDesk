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
    }
  } catch (e) {
    console.log(e.message);
  }
}
