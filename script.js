async function fetchRestaurants() {
  try {
    const res = await fetch("https://restaurant-api.school-network/api/restaurants"); // example endpoint
    if (!res.ok) throw new Error("Failed to fetch restaurants");
    const restaurants = await res.json();
    displayRestaurants(restaurants);
  } catch (error) {
    console.error("Error fetching restaurants:", error);
  }
}

function displayRestaurants(restaurants) {
  const container = document.getElementById("restaurant-container");
  restaurants.forEach(r => {
    const div = document.createElement("div");
    div.innerHTML = `<h3>${r.name}</h3><button onclick="fetchMenu(${r.id})">View Menu</button>`;
    container.appendChild(div);
  });
}

async function fetchMenu(restaurantId) {
  try {
    const res = await fetch(`https://restaurant-api.school-network/api/restaurants/${restaurantId}/menu`);
    if (!res.ok) throw new Error("Failed to fetch menu");
    const menu = await res.json();
    alert(`Menu for Restaurant ID ${restaurantId}: \n${menu.map(item => item.name).join(", ")}`);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

// Call initial fetch
fetchRestaurants();
