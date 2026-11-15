# NutriLife

NutriLife is a front end meal planning website for our Web Programming course. Users can build plates for breakfast, lunch, dinner, and snacks, then review their saved meals in My Routine.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Introduces NutriLife with an animated plate, a scroll demo, and Plate Chat. |
| Goals & Preferences | `goals.html` | Lets users choose a goal and set a daily calorie target. |
| Build My Day | `build.html` | Lets users add foods, adjust portions, and save a meal. Calories update after each food lands on the plate. |
| Food Explorer | `foods.html` | Lets users browse foods and serving sizes. |
| My Routine | `routine.html` | Shows saved meals and their estimated daily total. Users can compare it with a target, reopen a meal for editing, or print their plan. |

## How to run it

1. Download or clone this repository.
2. Open the project folder and launch `index.html` using Live Server.
3. Select **Build a plate**, add food, and click **Save breakfast**.
4. Open **My Routine** to see the saved meal and its estimated calories.

## Technologies

- HTML for the page structure
- CSS for styling, layouts, and animations
- JavaScript for the plate builder, calorie totals, and Plate Chat
- `localStorage` to save meals and the daily target in the browser

## Project status

Home, Build My Day, and My Routine have been tested together. Goals & Preferences and Food Explorer are being developed by teammate and will be tested with the rest of the site once integrated.

Food calorie values are sample estimates for the course demo.
