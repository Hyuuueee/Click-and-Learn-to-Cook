  var loadingTimer;
        var currentPage = "home-page";

        function startLoading(page) {

            clearTimeout(loadingTimer);

            document.getElementById("loadingScreen").style.display = "flex";

            window.scrollTo(0, 0);

            loadingTimer = setTimeout(function () {

                document.getElementById("home-page").style.display = "none";

                document.getElementById("chicken-page").style.display = "none";
                document.getElementById("pork-page").style.display = "none";
                document.getElementById("beef-page").style.display = "none";
                document.getElementById("fish-page").style.display = "none";
                document.getElementById("seafoods-page").style.display = "none";
                document.getElementById("vegetables-page").style.display = "none";

                document.getElementById(page).style.display = "block";

                currentPage = page;

                document.getElementById("loadingScreen").style.display = "none";

                window.scrollTo(0, 0);

            }, 500);

        }

        function showChicken() {
            startLoading("chicken-page");
        }

        function showPork() {
            startLoading("pork-page");
        }

        function showBeef() {
            startLoading("beef-page");
        }

        function showFish() {
            startLoading("fish-page");
        }

        function showSeafoods() {
            startLoading("seafoods-page");
        }

        function showVegetables() {
            startLoading("vegetables-page");
        }

        function showHome() {

            clearTimeout(loadingTimer);

            document.getElementById("loadingScreen").style.display = "none";

            document.getElementById("home-page").style.display = "block";

            document.getElementById("chicken-page").style.display = "none";
            document.getElementById("pork-page").style.display = "none";
            document.getElementById("beef-page").style.display = "none";
            document.getElementById("fish-page").style.display = "none";
            document.getElementById("seafoods-page").style.display = "none";
            document.getElementById("vegetables-page").style.display = "none";

            currentPage = "home-page";

            window.scrollTo(0, 0);

        }

        function goToRecommended() {

            if (currentPage !== "home-page") {
                showHome();
            }

            document.getElementById("recommended").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        function goToContact() {

            if (currentPage !== "home-page") {
                showHome();
            }

            document.getElementById("contact-page").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        function openRecipe(card) {

            var dishImage = card.querySelector(".dish-image img");
            var dishName = card.querySelector(".dish-info h3");

            document.getElementById("recipeDishImage").src = dishImage.src;
            document.getElementById("recipeDishName").textContent = dishName.textContent;

            showRecipeDetails(card);
            showRecipeVideo(card);

            document.getElementById("recipeModal").classList.add("active");
            document.body.classList.add("modal-open");

        }

        function openCategoryRecipe(card) {

            var dishImage = card.querySelector(".dish-image img");
            var dishName = card.querySelector("h3");

            document.getElementById("recipeDishImage").src = dishImage.src;
            document.getElementById("recipeDishName").textContent = dishName.textContent;

            showRecipeDetails(card);
            showRecipeVideo(card);

            document.getElementById("recipeModal").classList.add("active");
            document.body.classList.add("modal-open");

        }

        function showRecipeDetails(card) {

            var recipeData = card.querySelector(".recipe-data");

            var ingredientsDisplay = document.getElementById("recipeIngredients");
            var instructionsDisplay = document.getElementById("recipeInstructions");

            if (recipeData) {

                var ingredients = recipeData.querySelector(".recipe-ingredients");
                var instructions = recipeData.querySelector(".recipe-instructions");

                ingredientsDisplay.innerHTML = ingredients ? ingredients.innerHTML : "";
                instructionsDisplay.innerHTML = instructions ? instructions.innerHTML : "";

            } else {

                ingredientsDisplay.innerHTML = "<p>Recipe ingredients have not been added yet.</p>";
                instructionsDisplay.innerHTML = "<p>Recipe instructions have not been added yet.</p>";

            }

        }

        function showRecipeVideo(card) {

            var video = card.getAttribute("data-video");
            var link = card.getAttribute("data-link");

            var dishName = document.getElementById("recipeDishName").textContent;

            var videoSection = document.getElementById("recipeVideoSection");
            var videoFrame = document.getElementById("recipeVideo");
            var videoLink = document.getElementById("recipeVideoLink");
            var noVideoMessage = document.getElementById("noVideoMessage");

            videoFrame.src = "";

            if (video && video.trim() !== "") {

                videoFrame.style.display = "block";
                noVideoMessage.style.display = "none";

                videoFrame.src = video;

            } else {

                videoFrame.style.display = "none";
                noVideoMessage.style.display = "block";

            }

            if (link && link.trim() !== "") {

                videoLink.href = link;

            } else {

                videoLink.href =
                    "https://www.youtube.com/results?search_query=" +
                    encodeURIComponent(dishName + " recipe");

            }

            videoSection.style.display = "block";

        }

        function closeRecipe() {

            document.getElementById("recipeModal").classList.remove("active");

            document.body.classList.remove("modal-open");

            document.getElementById("recipeVideo").src = "";

        }

        document.getElementById("recipeModal").addEventListener("click", function (event) {

            if (event.target == this) {
                closeRecipe();
            }

        });

        function backToTop() {
            window.scrollTo(0, 0);
        }