export async function getWeatherFromLocal() {
  let data = JSON.parse(localStorage.getItem("weather"));

  if (data) {
    return data;
  } else {
    return null;
  }
}

export async function setWeatherInLocalStorage(data) {
  localStorage.setItem("weather", JSON.stringify(data));
}
