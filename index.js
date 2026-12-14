const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/api/saved-meals', async (req, res) => {
  console.log('Attempting to get all saved meals');

  const { data, error } = await supabase.from('saved_meals').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/api/saved-meals', async (req, res) => {
  console.log('Attempting to add saved meal');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const title = req.body.title;
  const image = req.body.image;
  const calories = req.body.calories;
  const protein = req.body.protein;
  const carbs = req.body.carbs;
  const fat = req.body.fat;

  if (!title) {
    console.log('Meal title is missing');
    res.statusCode = 400;
    res.json({
      message: "You're required to have a meal title",
    });
    return;
  }

  const { data, error } = await supabase
    .from('saved_meals')
    .insert([
      {
        title: title,
        image: image,
        calories: calories,
        protein: protein,
        carbs: carbs,
        fat: fat,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your meal',
    });
  } else {
    console.log(`Saved meal Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/api/meals', async (req, res) => {
  console.log('Attempting to search for meals');

  const calories = req.query.calories;
  const protein = req.query.protein;

   if (!calories) {
    console.log('Calories is missing');
    res.statusCode = 400;
    res.json({
      message: 'Calories is required',
    });
    return;
  }

  if (!protein) {
    console.log('Protein is missing');
    res.statusCode = 400;
    res.json({
      message: 'Protein is required',
    });
    return;
  }

  try {
    const url = `https://api.spoonacular.com/recipes/complexSearch?minCalories=${Number(calories) - 100}&maxCalories=${Number(calories) + 100}&minProtein=${Number(protein) - 10}&maxProtein=${Number(protein) + 10}&addRecipeNutrition=true&number=3&apiKey=${process.env.SPOONACULAR_KEY}`;

    const response = await fetch(url);

    if (response.status != 200) {
      console.log(`Spoonacular returned status: ${response.status}`);
      res.statusCode = 500;
      res.json({
        message: 'An error occurred when searching for meals',
      });
      return;
    }

    const spoonacularData = await response.json();

    if (!spoonacularData.results) {
      throw new Error('No meals were found');
    }

    const meals = [];

    spoonacularData.results.forEach((meal) => {
      let mealCalories = 0;
      let mealProtein = 0;
      let mealCarbs = 0;
      let mealFat = 0;

      meal.nutrition.nutrients.forEach((nutrient) => {
        if (nutrient.name === 'Calories') {
          mealCalories = nutrient.amount;
        } else if (nutrient.name === 'Protein') {
          mealProtein = nutrient.amount;
        } else if (nutrient.name === 'Carbohydrates') {
          mealCarbs = nutrient.amount;
        } else if (nutrient.name === 'Fat') {
          mealFat = nutrient.amount;
        }
      });

      meals.push({
        title: meal.title,
        image: meal.image,
        calories: mealCalories,
        protein: mealProtein,
        carbs: mealCarbs,
        fat: mealFat,
      });
    });

    res.json(meals);

  } catch (error) {
    console.log(`Error: ${JSON.stringify(error.message)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when searching for meals',
    });
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
