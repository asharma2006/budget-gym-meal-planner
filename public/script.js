let nutritionChart;

const swiper = new Swiper(".swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true
    }
});

document.getElementById("mealForm").addEventListener("submit", function(event) {
    event.preventDefault();
    findMeals();
});

async function findMeals() {
    const calories = document.getElementById("calories").value;
    const protein = document.getElementById("protein").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch(`/api/meals?calories=${calories}&protein=${protein}`);

        if (!response.ok) {
            throw new Error("Unable to find meals");
        }

        const meals = await response.json();

        message.textContent = meals.length + " meals found.";
        displayMeals(meals);
    } catch (error) {
        message.textContent = "Unable to load meals. Please try again.";
    }
}

function displayMeals(meals) {
    const results = document.getElementById("mealResults");
    results.innerHTML = "";

    meals.forEach(function(meal) {
        const slide = document.createElement("div");
        slide.className = "swiper-slide meal-card";

        const title = document.createElement("h3");
        title.textContent = meal.title;

        const image = document.createElement("img");
        image.src = meal.image;
        image.alt = meal.title;

        const nutrition = document.createElement("p");
        nutrition.textContent = `Calories: ${meal.calories} | Protein: ${meal.protein}g`;

        const chartButton = document.createElement("button");
        chartButton.textContent = "View Nutrition";
        chartButton.onclick = function() {
            showNutrition(meal);
        };

        const saveButton = document.createElement("button");
        saveButton.textContent = "Save Meal";
        saveButton.onclick = function() {
            saveMeal(meal);
        };

        slide.append(title, image, nutrition, chartButton, saveButton);
        results.appendChild(slide);
    });

    swiper.update();
    swiper.slideTo(0);

    if (meals.length > 0) {
        showNutrition(meals[0]);
    } else if (nutritionChart) {
        nutritionChart.destroy();
        nutritionChart = null;
    }
}

function showNutrition(meal) {
    if (nutritionChart) {
        nutritionChart.destroy();
    }

    nutritionChart = new Chart(document.getElementById("nutritionChart"), {
        type: "bar",
        data: {
            labels: ["Protein", "Carbs", "Fat"],
            datasets: [{
                label: "Nutrition (grams)",
                data: [meal.protein, meal.carbs, meal.fat],
                backgroundColor: ["#286b3b", "#e5b94e", "#dc8050"]
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

async function saveMeal(meal) {
    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/saved-meals", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(meal)
        });

        if (!response.ok) {
            throw new Error("Unable to save meal");
        }

        message.textContent = "Meal saved successfully!";
        loadSavedMeals();
    } catch (error) {
        message.textContent = "Unable to save meal.";
    }
}

async function loadSavedMeals() {
    const savedMeals = document.getElementById("savedMeals");

    try {
        const response = await fetch("/api/saved-meals");

        if (!response.ok) {
            throw new Error("Unable to load saved meals");
        }

        const meals = await response.json();
        savedMeals.innerHTML = "";

        if (meals.length === 0) {
            savedMeals.textContent = "No saved meals yet.";
        }

        meals.forEach(function(meal) {
            const item = document.createElement("p");
            item.textContent = `${meal.title} - ${meal.calories} calories, ${meal.protein}g protein`;
            savedMeals.appendChild(item);
        });
    } catch (error) {
        savedMeals.textContent = "Unable to load saved meals.";
    }
}

document.getElementById("loadSavedMeals").addEventListener("click", loadSavedMeals);