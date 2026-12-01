import { getPlants } from "./plant.js";

let plants = document.querySelector(".plants");

async function loadPlants() {
  plants.innerHTML = "";

  let plns = await getPlants();

  console.log(plns);
  if (!plns) {
    console.log("returned");
    return;
  }

  plns.plants.forEach(async (plan) => {
    let htmlString = await createPlantTemplate(plan);

    const template = document.createElement("template");

    template.innerHTML = htmlString.trim();

    plants.append(template.content);
  });
}

async function createPlantTemplate(plant) {
  const critique = `"<div class="absolute top-[269px] right-[16px] text-white bg-red-600 p-[2px] rounded-[10px]">Stock critique</div>"`;
  return `<div 
           class="plant min-w-0 overflow-hidden rounded-xl border border-gray-200 p-3 shadow-sm relative" data-id=${
             plant.id
           }
        >
         ${plant.quantity <= 5 ? critique : ""}
          <div class="flex flex-col gap-[10px]">
            <div class="img aspect-[4/3] overflow-hidden rounded-[10px]">
              <img
                class="h-full w-full object-cover"
                src=${plant.image}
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

await loadPlants();
