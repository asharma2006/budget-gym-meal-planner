# Budget Gym Meal Planner

## Description

Our website helps college students find meals based on their calorie and protein goals. Users can search for meals, view nutrition information, and save meals they like.

## Target Browsers

- Google Chrome
- Safari
- Firefox
- Microsoft Edge
- iOS and Android browsers

## Developer Manual
This manual is for future developers who wish to take access of Budget Gym Meal Planner once we are 
finished. This Manual will show you how our system is designed to help understand how it works.

## System Overview
Frontend: such as HTML, CSS, JavaScript live in the public/ folder.
Backend: such as Node.js live in index.js
Database: Supabase, table is saved_meals and found on supabase website
API: Spoonacular Food API
Hosting: Vercel and in our project all the info is in Vercel.json

## Installing the application and dependencies
Needed: Node.js, Supabase account, Spoomacular account, Github and Vercel account

Step 1: Clone the repository and open the folder

Step 2: Install the dependencies in package.json
        "npm install"
        
Step 3: Create the database table in Supabase and open table editor to make a table called saved_meals. Should include columns id, title,image,calories,protein,carbs and fat.

Step 4: Allow the server to read the table. Open sup abase sql editor and run this:
GRANT SELECT, INSERT ON public.saved_meals TO anon;
ALTER TABLE public.saved_meals DISABLE ROW LEVEL SECURITY;

Step 5: create a file called .env and include SUPABASE_URL, SUPABASE_KEY, and SPOONACULAR_KEY

## Run the application on a server
to access the server open http://localhost:3000 when not using Vercel

Push all changes to GitHub as it connects with the actual host Vercel at the end
Once you get to Vercel make sure to go to settings/environment variables  and add everything from .env so you can see your site. Also update and make sure everything is correct in vercel.json as it tells vercel what to do with the code. After any change on vercel, redeploy so changes can be seen.

## Run the tests
Visit all of the navigation pages such as help, about and meal planner.
Enter calories and protein, move between meals, view nutrition and save meals to see if the website works

#What each endpoint does
GET /api/,meals : Searches Spoonacular for meals which are close to calories and protein. findMeals() uses it

Get /api/saved_meals : reads all saved meals from supabase loadSavedMeals() uses it

POST /api/saved_meals saves a meal to supabase saveMeal() uses it

## Known Bugs
The same shared list. As of right now one bug seen from usability testing includes the fact
that all of the meals are saved in the same list. Whenever anyone likes a meal it is saved in one big community list.

Saved meals can also not be deleted it requires the editor or creator to go to supabase to manually remove it themselves.

When searching you get maximum 3 meals which less than what most users want. It is very limited and nutrition values are not whole they are numbers like 530.95 instead of whole numbers which confuses some people

All testing is manual nothing is automated.

## Future Development
• add a way for users to get a personalized saved list instead of sharing one big one

• Provide more than just 3 food options every time

• Provide recipes on how to make the food

• Add features to delete certain items from saved meals

• add allergy filters to allow those with allergies to have easier navigation and a more personalized experience










