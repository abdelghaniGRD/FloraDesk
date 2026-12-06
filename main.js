import {
  getPlants,
  kpis,
  updateLocalStorage,
  deletePlantById,
  getPlantById,
  updatePlant,
} from "./plant.js";

import {
  validateName,
  validateCategory,
  validateExposition,
  validateQuantity,
  validatePrice,
  validateImageUrl,
} from "./js/Validation.js";

import {
  getWeather,
  getWeatherDescription,
  getCareAdvice,
} from "./js/WeatherService.js";

import { getWeatherFromLocal } from "./js/LocalSrorageService.js";

//KPI's
let plantsParent = document.querySelector(".plants");
let reference = document.querySelector("#reference");
let stock = document.querySelector("#stock");
let stockValue = document.querySelector("#stockValue");
const form = document.querySelector(".addForm");

//Search
const searchInput = document.querySelector("#search");
const searchCategory = document.querySelector("#category-select");
const searchSorting = document.querySelector("#sorting-select");
const btnSearch = document.querySelector("#btnSearch");
const cityInput = document.querySelector("#cityInput");
const weatherSearch = document.querySelector("#weatherSearch");
const weatherStatus = document.querySelector("#weatherStatus");
const weatherResult = document.querySelector("#weatherResult");
const weatherLocation = document.querySelector("#weatherLocation");
const weatherDescription = document.querySelector("#weatherDescription");
const weatherTemperature = document.querySelector("#weatherTemperature");
const weatherWind = document.querySelector("#weatherWind");
const weatherPrecipitation = document.querySelector("#weatherPrecipitation");
const weatherAdvice = document.querySelector("#weatherAdvice");
const deleteDialog = document.querySelector("#deleteDialog");
const cancelDelete = document.querySelector("#cancelDelete");
const confirmDelete = document.querySelector("#confirmDelete");

// form inputs
const name = document.querySelector("#name");
const sname = document.querySelector("#sname");
const category = document.querySelector("#categories-select");
const exposition = document.querySelector("#exposition");
const watering = document.querySelector("#watering-select");
const quantity = document.querySelector("#quantity");
const price = document.querySelector("#price");
const url = document.querySelector("#url");
const add = document.querySelector("#addNew");
const nameError = document.querySelector("#nameError");
const categoryError = document.querySelector("#categoryError");
const expositionError = document.querySelector("#expositionError");
const quantityError = document.querySelector("#quantityError");
const priceError = document.querySelector("#priceError");
const urlError = document.querySelector("#urlError");

let data = null;

const Status = Object.freeze({
  addNewMode: 0,
  editMode: 1,
});

let currentStatus = Status.addNewMode;
let currentPlantId = null;
let plantToDeleteId = null;

const noPlantFoundHtML = `<div class="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 px-6 py-16 text-center">
  <!-- Plant / Leaf Icon -->
  <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
    <svg xmlns="http://w3.org" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-7m0 0c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6zm0 0c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
    </svg>
  </div>

  <!-- Main Heading -->
  <h3 class="text-lg font-semibold text-gray-800">
    Aucune plante trouvée
  </h3>

  <!-- Description -->
  <p class="mt-1.5 max-w-sm text-sm text-gray-500">
    Aucune plante ne correspond à votre recherche ou votre inventaire est actuellement vide.
  </p>

</div>
`;

await loadPlants();

// 1. Extract unique values using Set
const categories = [...new Set(data.map((plant) => plant.category))];
const wateringOptions = [...new Set(data.map((plant) => plant.watering))];

function populateSelect(selectId, items) {
  const select = document.getElementById(selectId);

  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
}

// Populate both dropdowns of the form
populateSelect("categories-select", categories);
populateSelect("watering-select", wateringOptions);

// populate both dropdown of the modal
populateSelect("category-select", categories);

document.addEventListener("submit", async (e) => {
  e.preventDefault();

  const validName = validateName(name.value);
  const validCategory = validateCategory(category.value);
  const validExposition = validateExposition(exposition.value);
  const validQuantity = validateQuantity(quantity.value);
  const validPrice = validatePrice(price.value);
  const validUrl = validateImageUrl(url.value);

  nameError.textContent = validName ? "" : "Entrez un nom de plante valide.";
  nameError.classList.toggle("hidden", validName);
  name.setAttribute("aria-invalid", !validName);

  categoryError.textContent = validCategory
    ? ""
    : "Choisissez une catégorie valide.";
  categoryError.classList.toggle("hidden", validCategory);
  category.setAttribute("aria-invalid", !validCategory);

  expositionError.textContent = validExposition
    ? ""
    : "Entrez une exposition valide.";
  expositionError.classList.toggle("hidden", validExposition);
  exposition.setAttribute("aria-invalid", !validExposition);

  quantityError.textContent = validQuantity
    ? ""
    : "La quantité doit être un nombre entier positif ou zéro.";
  quantityError.classList.toggle("hidden", validQuantity);
  quantity.setAttribute("aria-invalid", !validQuantity);

  priceError.textContent = validPrice
    ? ""
    : "Entrez un prix positif avec maximum deux décimales.";
  priceError.classList.toggle("hidden", validPrice);
  price.setAttribute("aria-invalid", !validPrice);

  urlError.textContent = validUrl
    ? ""
    : "Entrez une URL qui commence par http:// ou https://.";
  urlError.classList.toggle("hidden", validUrl);
  url.setAttribute("aria-invalid", !validUrl);

  if (
    !validName ||
    !validCategory ||
    !validExposition ||
    !validQuantity ||
    !validPrice ||
    !validUrl
  ) {
    if (!validName) name.focus();
    else if (!validCategory) category.focus();
    else if (!validExposition) exposition.focus();
    else if (!validQuantity) quantity.focus();
    else if (!validPrice) price.focus();
    else url.focus();
    return;
  }

  if (currentStatus === Status.addNewMode) {
    const plant = {
      id: crypto.randomUUID(),
      name: name.value,
      scientificName: sname.value,
      category: category.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: Number(quantity.value),
      price: Number(price.value),
      image: url.value,
    };

    data.unshift(plant);
    await updateLocalStorage(data);
  } else {
    let plant = {
      id: currentPlantId,
      name: name.value,
      scientificName: sname.value,
      category: category.value,
      exposition: exposition.value,
      watering: watering.value,
      quantity: Number(quantity.value),
      price: Number(price.value),
      image: url.value,
    };

    await updatePlant(plant);
  }
  form.reset();
  await loadPlants();
  await loadStatistics();

  currentStatus = Status.addNewMode;
  currentPlantId = null;
  add.textContent = "Ajouter";
});

plantsParent.addEventListener("click", async (e) => {
  if (e.target.classList.contains("Delete")) {
    let plant = e.target.closest(".plant");
    plantToDeleteId = plant.dataset.id;
    deleteDialog.showModal();
  } else if (e.target.classList.contains("Modify")) {
    currentStatus = Status.editMode;
    //updating logic
    let plant = e.target.closest(".plant");
    currentPlantId = plant.dataset.id;
    add.textContent = "Modifier";
    await loadPlantsInfoToForm();
  }
});

cancelDelete.addEventListener("click", () => {
  deleteDialog.close();
});

deleteDialog.addEventListener("close", () => {
  plantToDeleteId = null;
});

confirmDelete.addEventListener("click", async () => {
  if (plantToDeleteId) {
    await deleteplant(plantToDeleteId);
    deleteDialog.close();
  }
});

btnSearch.addEventListener("click", async () => {
  try {
    btnSearch.textContent = "Chargement ...";
    await loadPlants();
  } catch (e) {
    console.log(e.message);
  } finally {
    btnSearch.textContent = "Cherche";
  }
});

weatherSearch.addEventListener("click", loadWeather);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    loadWeather();
  }
});

async function loadWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResult.classList.add("hidden");
    weatherStatus.textContent = "Entrez le nom d'une ville.";
    return;
  }

  weatherSearch.disabled = true;
  weatherStatus.textContent = "Chargement de la météo...";
  weatherResult.classList.add("hidden");

  try {
    const weather = await getWeather(city);

    if (weather === null) {
      weatherStatus.textContent =
        "Ville introuvable. Vérifiez le nom et réessayez.";
      return;
    }

    weatherLocation.textContent = weather.country
      ? `${weather.city}, ${weather.country}`
      : weather.city;
    weatherDescription.textContent = getWeatherDescription(weather.weatherCode);
    weatherTemperature.textContent = `${weather.temperature} °C`;
    weatherWind.textContent = `${weather.windSpeed} km/h`;
    weatherPrecipitation.textContent = `${weather.precipitation} mm`;
    weatherAdvice.textContent = getCareAdvice(weather);
    weatherStatus.textContent = "Météo mise à jour.";
    weatherResult.classList.remove("hidden");
  } catch (e) {
    weatherStatus.textContent =
      "Impossible de récupérer la météo. Vérifiez votre connexion et réessayez.";
  } finally {
    weatherSearch.disabled = false;
  }
}

async function loadPlantsInfoToForm() {
  let plant = await getPlantById(currentPlantId);
  if (!plant) return;
  name.value = plant.name;
  sname.value = plant.scientificName;
  category.value = plant.category;
  exposition.value = plant.exposition;
  watering.value = plant.watering;
  quantity.value = plant.quantity;
  price.value = plant.price;
  url.value = plant.image;
}

async function loadPlants() {
  plantsParent.innerHTML = "";

  data = await getPlants(
    searchInput.value,
    searchCategory.value,
    searchSorting.value
  );

  if (!data) {
    console.log("returned");
    return;
  }

  if (data.length === 0) {
    const template = document.createElement("template");

    template.innerHTML = noPlantFoundHtML.trim();

    plantsParent.append(template.content);
    return;
  }

  data.forEach(async (plan) => {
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
                  <span class="quantity text-green-700 font-medium text-[20px]">${
                    plant.quantity
                  }</span>
                  OnStock
                </p>
              </div>
              <div class="mt-[10px] flex justify-around">
                <button
                  class="Delete text-white p-[10px] bg-red-500 rounded-[10px] w-[120px] font-bold"
                >
                  Supprimer
                </button>
                <button
                  class="Modify text-white p-[10px] bg-blue-500 rounded-[10px] w-[120px] font-bold"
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
}

async function deleteplant(id) {
  await deletePlantById(id);
  await loadPlants();
}

async function initWeather() {
  const weather = await getWeatherFromLocal();
  console.log(weather);

  if (!weather) return;

  weatherSearch.disabled = true;
  weatherStatus.textContent = "Chargement de la météo...";
  weatherResult.classList.add("hidden");

  weatherLocation.textContent = weather.country
    ? `${weather.city}, ${weather.country}`
    : weather.city;
  weatherDescription.textContent = getWeatherDescription(weather.weatherCode);
  weatherTemperature.textContent = `${weather.temperature} °C`;
  weatherWind.textContent = `${weather.windSpeed} km/h`;
  weatherPrecipitation.textContent = `${weather.precipitation} mm`;
  weatherAdvice.textContent = getCareAdvice(weather);
  weatherStatus.textContent = "Météo mise à jour.";
  weatherResult.classList.remove("hidden");

  weatherSearch.disabled = false;
}

await initWeather();
