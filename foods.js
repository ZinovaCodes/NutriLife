        var foods = [
            { slot: 0,  name: "Egg",               icon: "🍳", portion: "1 large egg",     kcal: 72,  group: "Protein",    color: "#f5e8c4" },
            { slot: 1,  name: "Whole wheat toast", icon: "🍞", portion: "1 slice",         kcal: 80,  group: "Grains",     color: "#f3dfcd" },
            { slot: 2,  name: "Avocado",           icon: "🥑", portion: "50 g",            kcal: 80,  group: "Fruits",     color: "#e4edcc" },
            { slot: 5,  name: "Cooked rice",       icon: "🍚", portion: "½ cup",           kcal: 103, group: "Grains",     color: "#e6eaf2" },
            { slot: 6,  name: "Grilled chicken",   icon: "🍗", portion: "100 g",           kcal: 165, group: "Protein",    color: "#f5dbc9" },
            { slot: 4,  name: "Broccoli",          icon: "🥦", portion: "1 cup chopped",   kcal: 31,  group: "Vegetables", color: "#e4edda" },
            { slot: 7,  name: "Apple",             icon: "🍎", portion: "1 medium apple",  kcal: 95,  group: "Fruits",     color: "#f6dad7" },
            { slot: 8,  name: "Plain yogurt",      icon: "🥛", portion: "150 g",           kcal: 92,  group: "Dairy",      color: "#e9e0f5" },
            { slot: 9,  name: "Hummus",            icon: "🥣", portion: "2 tbsp",          kcal: 70,  group: "Protein",    color: "#f5e6c8" },
            { slot: 3,  name: "Tomato",            icon: "🍅", portion: "1 medium tomato", kcal: 22,  group: "Vegetables", color: "#f6dfd7" },
            { slot: 10, name: "Blueberries",       icon: "🫐", portion: "½ cup",           kcal: 42,  group: "Fruits",     color: "#e7def4" },
            { slot: 11, name: "Carrots",           icon: "🥕", portion: "1 medium carrot", kcal: 25,  group: "Vegetables", color: "#f7e4cb" }
        ];

        var recipes = [
            {
                name: "Avocado egg toast",
                text: "Toast the bread, mash the avocado, and top with a cooked egg.",
                slots: [1, 2, 0]
            },
            {
                name: "Rice & hummus bowl",
                text: "Spoon hummus over warm rice and finish with steamed broccoli.",
                slots: [5, 9, 4]
            },
            {
                name: "Blueberry yogurt bowl",
                text: "Spoon the yogurt into a bowl and scatter blueberries on top.",
                slots: [8, 10]
            }
        ];

        var storageKey = "nutrilife-saved-meals";
        var totalSlots = 12;

        function foodBySlot(slot) {
            return foods.find(function (food) {
                return food.slot === slot;
            });
        }

        function readSavedMeals() {
            try {
                return JSON.parse(localStorage.getItem(storageKey)) || {};
            } catch (error) {
                return {};
            }
        }

        function makeGroupOptions() {
            var select = document.getElementById("group-select");
            var groups = ["All groups"];

            foods.forEach(function (food) {
                if (groups.indexOf(food.group) === -1) {
                    groups.push(food.group);
                }
            });

            groups.forEach(function (group) {
                select.insertAdjacentHTML("beforeend",
                    '<option value="' + group + '">' + group + "</option>");
            });
        }

        function showFoods() {
            var search = document.getElementById("search").value.trim().toLowerCase();
            var group = document.getElementById("group-select").value;
            var grid = document.getElementById("food-grid");
            var html = "";

            foods.forEach(function (food) {
                var matchesSearch = food.name.toLowerCase().indexOf(search) !== -1;
                var matchesGroup = group === "All groups" || food.group === group;

                if (matchesSearch && matchesGroup) {
                    html += `
                        <article class="food-card">
                            <div class="food-picture" style="background-color: ${food.color}">
                                <span>${food.icon}</span>
                            </div>
                            <div class="food-info">
                                <h3>${food.name}</h3>
                                <small>${food.portion} · ~${food.kcal} kcal</small>
                                <button class="add-button" type="button"
                                        aria-label="Add ${food.name}"
                                        onclick="addFood(${food.slot})">+ Add</button>
                            </div>
                        </article>
                    `;
                }
            });

            grid.innerHTML = html;
            document.getElementById("no-results").hidden = html !== "";
        }

        function showRecipes() {
            var grid = document.getElementById("recipe-grid");

            recipes.forEach(function (recipe, index) {
                var total = 0;

                recipe.slots.forEach(function (slot) {
                    total += foodBySlot(slot).kcal;
                });

                grid.insertAdjacentHTML("beforeend", `
                    <article class="recipe-card">
                        <h3>${recipe.name}</h3>
                        <p>${recipe.text} ~${total} kcal.</p>
                        <button class="add-button" type="button"
                                aria-label="Add ${recipe.name}"
                                onclick="addRecipe(${index})">+ Add recipe</button>
                    </article>
                `);
            });
        }

        function addToMeal(slots, label) {
            var meal = document.getElementById("meal-select").value;
            var status = document.getElementById("add-status");
            var meals = readSavedMeals();
            var portions = Array.isArray(meals[meal]) ? meals[meal] : [];

            for (var i = 0; i < totalSlots; i++) {
                portions[i] = portions[i] || 0;
            }

            slots.forEach(function (slot) {
                portions[slot] = portions[slot] + 1;
            });

            meals[meal] = portions;

            try {
                localStorage.setItem(storageKey, JSON.stringify(meals));
                status.style.color = "#1f6f5c";
                status.innerHTML = label + " added to your " + meal.toLowerCase() +
                    ' draft. <a href="build.html?meal=' + meal.toLowerCase() +
                    '">Open plate ↗</a>';
            } catch (error) {
                status.style.color = "#b3261e";
                status.textContent = "This browser could not save your meal.";
            }
        }

        function addFood(slot) {
            addToMeal([slot], foodBySlot(slot).name);
        }

        function addRecipe(index) {
            addToMeal(recipes[index].slots, recipes[index].name);
        }

        makeGroupOptions();
        showFoods();
        showRecipes();