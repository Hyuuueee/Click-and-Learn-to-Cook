var loadingTimer;
var currentPage = "home-page";

const pageIds = [
    "home-page",
    "chicken-page",
    "pork-page",
    "beef-page",
    "fish-page",
    "seafoods-page",
    "vegetables-page"
];

function getElement(id) {
    return document.getElementById(id);
}

function startLoading(page) {
    clearTimeout(loadingTimer);

    const loadingScreen = getElement("loadingScreen");

    if (loadingScreen) {
        loadingScreen.style.display = "flex";
    }

    window.scrollTo(0, 0);

    loadingTimer = setTimeout(function () {
        pageIds.forEach(function (id) {
            const element = getElement(id);

            if (element) {
                element.style.display = "none";
            }
        });

        const targetPage = getElement(page);

        if (targetPage) {
            targetPage.style.display = "block";
            currentPage = page;
        }

        if (loadingScreen) {
            loadingScreen.style.display = "none";
        }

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

    const loadingScreen = getElement("loadingScreen");

    if (loadingScreen) {
        loadingScreen.style.display = "none";
    }

    pageIds.forEach(function (id) {
        const element = getElement(id);

        if (element) {
            element.style.display = id === "home-page" ? "block" : "none";
        }
    });

    currentPage = "home-page";

    window.scrollTo(0, 0);
}

function goToRecommended() {
    if (currentPage !== "home-page") {
        showHome();
    }

    setTimeout(function () {
        const recommended = getElement("recommended");

        if (recommended) {
            recommended.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }, 100);
}

function goToContact() {
    if (currentPage !== "home-page") {
        showHome();
    }

    setTimeout(function () {
        const contact = getElement("contact-page");

        if (contact) {
            contact.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }, 100);
}

function openRecipe(card) {
    if (!card) return;

    const dishImage = card.querySelector(".dish-image img");
    const dishName = card.querySelector(".dish-info h3");

    if (dishImage && getElement("recipeDishImage")) {
        getElement("recipeDishImage").src = dishImage.src;
    }

    if (dishName && getElement("recipeDishName")) {
        getElement("recipeDishName").textContent = dishName.textContent;
    }

    showRecipeDetails(card);
    showRecipeVideo(card);
    showRecipeCitations(card);

    const modal = getElement("recipeModal");

    if (modal) {
        modal.classList.add("active");
        document.body.classList.add("modal-open");
    }
}

function openCategoryRecipe(card) {
    if (!card) return;

    const dishImage = card.querySelector(".dish-image img");
    const dishName = card.querySelector("h3");

    if (dishImage && getElement("recipeDishImage")) {
        getElement("recipeDishImage").src = dishImage.src;
    }

    if (dishName && getElement("recipeDishName")) {
        getElement("recipeDishName").textContent = dishName.textContent;
    }

    showRecipeDetails(card);
    showRecipeVideo(card);
    showRecipeCitations(card);

    const modal = getElement("recipeModal");

    if (modal) {
        modal.classList.add("active");
        document.body.classList.add("modal-open");
    }
}

function showRecipeDetails(card) {
    const recipeData = card.querySelector(".recipe-data");

    const ingredientsDisplay = getElement("recipeIngredients");
    const instructionsDisplay = getElement("recipeInstructions");

    if (!ingredientsDisplay || !instructionsDisplay) return;

    if (recipeData) {
        const ingredients = recipeData.querySelector(".recipe-ingredients");
        const instructions = recipeData.querySelector(".recipe-instructions");

        ingredientsDisplay.innerHTML = ingredients
            ? ingredients.innerHTML
            : "<p>Recipe ingredients have not been added yet.</p>";

        instructionsDisplay.innerHTML = instructions
            ? instructions.innerHTML
            : "<p>Recipe instructions have not been added yet.</p>";

    } else {
        ingredientsDisplay.innerHTML =
            "<p>Recipe ingredients have not been added yet.</p>";

        instructionsDisplay.innerHTML =
            "<p>Recipe instructions have not been added yet.</p>";
    }
}

function showRecipeVideo(card) {
    const video = card.getAttribute("data-video");
    const link = card.getAttribute("data-link");

    const dishNameElement = getElement("recipeDishName");
    const dishName = dishNameElement ? dishNameElement.textContent : "Recipe";

    const videoSection = getElement("recipeVideoSection");
    const videoFrame = getElement("recipeVideo");
    const videoLink = getElement("recipeVideoLink");
    const noVideoMessage = getElement("noVideoMessage");

    if (!videoFrame || !videoSection) return;

    videoFrame.src = "";

    if (video && video.trim() !== "") {
        videoFrame.style.display = "block";

        if (noVideoMessage) {
            noVideoMessage.style.display = "none";
        }

        videoFrame.src = video;

    } else {
        videoFrame.style.display = "none";

        if (noVideoMessage) {
            noVideoMessage.style.display = "block";
        }
    }

    if (videoLink) {
        if (link && link.trim() !== "") {
            videoLink.href = link;
        } else {
            videoLink.href =
                "https://www.youtube.com/results?search_query=" +
                encodeURIComponent(dishName + " recipe");
        }
    }

    videoSection.style.display = "block";
}

function showRecipeCitations(card) {
    const imageCredit = getElement("recipeImageCredit");
    const videoCredit = getElement("recipeVideoCredit");

    const imageCitation = document.querySelector(".image-citation");
    const videoCitation = document.querySelector(".video-citation");

    const imageOwner = card.getAttribute("data-image-credit") || "";
    const imageSource = card.getAttribute("data-image-source") || "";

    const videoOwner = card.getAttribute("data-video-credit") || "";
    const videoSource = card.getAttribute("data-video-source") || "";

    if (imageCitation) {
        if (imageOwner || imageSource) {
            imageCitation.style.display = "flex";
        } else {
            imageCitation.style.display = "none";
        }
    }

    if (imageCredit) {
        imageCredit.textContent = imageOwner || "Image source";

        if (imageSource) {
            imageCredit.href = imageSource;
            imageCredit.target = "_blank";
            imageCredit.rel = "noopener noreferrer";
        } else {
            imageCredit.removeAttribute("href");
        }
    }

    if (videoCitation) {
        if (videoOwner || videoSource) {
            videoCitation.style.display = "flex";
        } else {
            videoCitation.style.display = "none";
        }
    }

    if (videoCredit) {
        videoCredit.textContent = videoOwner || "Video source";

        if (videoSource) {
            videoCredit.href = videoSource;
            videoCredit.target = "_blank";
            videoCredit.rel = "noopener noreferrer";
        } else {
            videoCredit.removeAttribute("href");
        }
    }
}

function closeRecipe() {
    const modal = getElement("recipeModal");
    const videoFrame = getElement("recipeVideo");

    if (modal) {
        modal.classList.remove("active");
    }

    document.body.classList.remove("modal-open");

    if (videoFrame) {
        videoFrame.src = "";
    }
}

function backToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const modal = getElement("recipeModal");

    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeRecipe();
            }
        });
    }
});