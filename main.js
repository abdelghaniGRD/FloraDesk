import { getPlants, kpis } from "./plant.js";

let plantsParent = document.querySelector(".plants");
let reference = document.querySelector("#reference");
let stock = document.querySelector("#stock");
let stockValue = document.querySelector("#stockValue");

// form inputs
const name = document.querySelector("#name");
const sname = document.querySelector("#sname");
const category = document.querySelector("#category");
const exposition = document.querySelector("#exposition");
const watering = document.querySelector("#arrosage");
const quantity = document.querySelector("#quantity");
const price = document.querySelector("#price");
const url = document.querySelector("#url");

let data = null;

document.addEventListener("submit", async (e) => {
  e.preventDefault();

  const plant = {
    id: crypto.randomUUID(),
    name: name.value,
    scientificName: sname.value,
    category: category.value,
    exposition: exposition.value,
    watering: watering.value,
    quantity: quantity.value,
    price: price.value,
    image: url.value,
  };

  data.plants.unshift(plant);

  await loadPlants();
});

async function loadPlants() {
  plantsParent.innerHTML = "";

  data = await getPlants();

  if (!data) {
    console.log("returned");
    return;
  }

  data.plants.forEach(async (plan) => {
    let htmlString = await createPlantTemplate(plan);

    const template = document.createElement("template");

    template.innerHTML = htmlString.trim();

    plantsParent.append(template.content);
  });

  await loadStatistics();
}

async function createPlantTemplate(plant) {
  // 1. Removed the extra double quotes around the <div>
  const critique = `<div class="absolute top-[245px] right-[16px] text-white bg-red-600 p-[2px] rounded-[10px]">Stock critique</div>`;

  return `<div 
             class="plant min-w-0 overflow-hidden rounded-xl border border-gray-200 p-3 shadow-sm relative" data-id="${
               plant.id
             }"
          >
              ${plant.quantity <= 5 ? critique : ""}
            <div class="flex flex-col gap-[10px]">
              <div class="img aspect-[4/3] overflow-hidden rounded-[10px]">
                <img
                  class="h-full w-full object-cover"
                  src="${plant.image}"
                />
              </div>
              <p class="font-bold text-[21px]">${plant.name}</p>
              <p class="Plante ornementale">${plant.category}</p>
              <div class="flex items-center justify-between mt-[10px]">
                <p class="text-gray-600 font-medium text-[20px]">
                  Prix: <span class="font-bold text-green-700">${
                    plant.price
                  } DH</span>
                </p>
                <p
                  class="font-medium text-[20px] border-green-300 border-[1px] rounded-[10px] p-[5px]"
                >
                  <span class="text-green-700 font-medium text-[20px]">${
                    plant.quantity
                  }</span>
                  OnStock
                </p>
              </div>
              <div class="mt-[10px] flex justify-around">
                <button
                  class="text-white p-[10px] bg-red-500 rounded-[10px] w-[120px] font-bold"
                >
                  Supprimer
                </button>
                <button
                  class="text-white p-[10px] bg-blue-500 rounded-[10px] w-[120px] font-bold"
                >
                  Modifier
                </button>
              </div>
            </div>
          </div>
  `;
}

async function loadStatistics() {
  let statistics = await kpis();

  const formattedMAD = new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
  }).format(statistics.stockValue);

  const formattedStock = new Intl.NumberFormat("fr-MA", {
    style: "decimal",
  }).format(statistics.stock);

  reference.textContent = statistics.references;
  stock.textContent = formattedStock;
  stockValue.textContent = formattedMAD;

  console.log(statistics);
}

await loadPlants();
