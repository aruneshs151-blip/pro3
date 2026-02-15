const RecipeApp = (() => {

    const recipes = [
        {
            id: 1,
            title: "Spaghetti",
            ingredients: ["Pasta", "Salt", "Sauce"],
            steps: [
                "Boil water",
                {
                    text: "Make sauce",
                    substeps: ["Heat pan", "Add tomato", "Simmer"]
                },
                "Mix and serve"
            ]
        },
        {
            id: 2,
            title: "Salad",
            ingredients: ["Lettuce", "Tomato", "Cucumber"],
            steps: ["Chop vegetables", "Mix", "Serve"]
        }
    ];

    const container = document.querySelector("#recipe-container");

    /* ---------- Recursion to render steps ---------- */
    const renderSteps = (steps, level = 0) => {
        return steps.map(step => {
            if (typeof step === "string") {
                return `<li class="step-level-${level}">${step}</li>`;
            }

            return `
                <li class="step-level-${level}">
                    ${step.text}
                    <ul>${renderSteps(step.substeps, level + 1)}</ul>
                </li>
            `;
        }).join("");
    };

    /* ---------- Create card ---------- */
    const createCard = (recipe) => `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>

            <button data-id="${recipe.id}" data-type="steps">Show Steps</button>
            <button data-id="${recipe.id}" data-type="ingredients">Show Ingredients</button>

            <div class="steps-container" id="steps-${recipe.id}">
                <ul>${renderSteps(recipe.steps)}</ul>
            </div>

            <div class="ingredients-container" id="ingredients-${recipe.id}">
                <ul>
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                </ul>
            </div>
        </div>
    `;

    /* ---------- Render ---------- */
    const renderRecipes = () => {
        container.innerHTML = recipes.map(createCard).join("");
    };

    /* ---------- Toggle handler (event delegation) ---------- */
    const handleToggle = (e) => {
        if (!e.target.dataset.type) return;

        const id = e.target.dataset.id;
        const type = e.target.dataset.type;

        const box = document.querySelector(`#${type}-${id}`);
        box.classList.toggle("visible");

        e.target.textContent =
            box.classList.contains("visible")
                ? `Hide ${type}`
                : `Show ${type}`;
    };

    /* ---------- Init ---------- */
    const init = () => {
        renderRecipes();
        container.addEventListener("click", handleToggle);
        console.log("RecipeApp ready!");
    };

    return { init };

})();

RecipeApp.init();