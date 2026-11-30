var clicked = false;

function drop() {
	var dd = document.getElementById("dropdown");
	if (clicked == false) {
		dd.style.display = "block";
		clicked = true;
	} else {
		dd.style.display = "none";
		clicked = false;
	}
}
function showMessage(text, isSuccess) {
	var box = document.getElementById("confirmation");
	box.textContent = text;
	box.style.color = isSuccess ? "#1f6f5c" : "#b3261e";
}

function clac() {
	savePreferences();
	var adultBox = document.querySelector('#calculate input[type="checkbox"]');
	var age = Number(document.getElementById("age").value);
	var heightCm = Number(document.getElementById("height").value);
	var weight = Number(document.getElementById("weight").value);
	var equation = document.getElementById("calEq").value;
	var activity = document.getElementById("actLevel").value;
	var plan = document.getElementById("planType").value;
	
	document.getElementById("plan_type").textContent = plan;

	if (!adultBox.checked) {
		document.getElementById("BMI").textContent = "____";
		document.getElementById("calorie").textContent = "____";
		document.getElementById("target").textContent = "";
		showMessage("Please check the box confirming you are 20 or older and not pregnant or breastfeeding.", false);
		return;
	}

	if (age < 20 || heightCm < 100 || weight < 25) {
		document.getElementById("BMI").textContent = "____";
		document.getElementById("calorie").textContent = "____";
		document.getElementById("target").textContent = "";
		showMessage("Please enter your age (20+), height (100 cm or more) and weight (25 kg or more).", false);
		return;
	}

	var heightM = heightCm / 100;
	var bmi = weight / (heightM * heightM);
	document.getElementById("BMI").textContent = bmi.toFixed(1);

	if (equation == "Choose an equation" || activity == "Choose activity") {
		document.getElementById("calorie").textContent = "____";
		document.getElementById("target").textContent = "";
		showMessage("BMI calculated. Choose a calorie equation and an activity level to get your calorie estimate.", false);
		return;
	}


	var bmr = 10 * weight + 6.25 * heightCm - 5 * age;
	if (equation == "Male equation") {
		bmr = bmr + 5;
	} else {
		bmr = bmr - 161; 
	}


	var multiplier = 1.2; 
	if (activity == "Lightly active") {
		multiplier = 1.375;
	} else if (activity == "Moderately active") {
		multiplier = 1.55;
	} else if (activity == "Very active") {
		multiplier = 1.725;
	}

	var calories = bmr * multiplier;


	if (plan == "Gain weight") {
		calories = calories + 250;
	} else if (plan == "Lose weight") {
		calories = calories - 250;
	}

	calories = Math.round(calories);

	document.getElementById("calorie").textContent = calories + " kcal";
	document.getElementById("target").textContent = calories + " kcal daily target";
	
	localStorage.setItem("nutrilife-daily-target", calories);
	
	showMessage("Success! Your BMI and daily calorie estimate have been calculated and saved.", true);
}
function savePreferences() {
	var vegOnly = document.getElementById("veg_only").checked;
	var hidden = [];

	// every checkbox with a value is a food (the adult checkbox has none)
	document.querySelectorAll('#form input[type="checkbox"][value]').forEach(function (box) {
		if (box.id !== "veg_only" && box.checked) {
			hidden.push(box.value);
		}
	});

	localStorage.setItem("nutrilife-preferences", JSON.stringify({
		vegOnly: vegOnly,
		hidden: hidden
	}));
}

// Tick the boxes again when the user comes back to this page
function loadPreferences() {
	try {
		var saved = JSON.parse(localStorage.getItem("nutrilife-preferences"));
		if (!saved) return;

		document.getElementById("veg_only").checked = saved.vegOnly;

		document.querySelectorAll('#form input[type="checkbox"][value]').forEach(function (box) {
			if (box.id !== "veg_only") {
				box.checked = saved.hidden.indexOf(box.value) !== -1;
			}
		});
	} catch (error) {}
}

loadPreferences();
