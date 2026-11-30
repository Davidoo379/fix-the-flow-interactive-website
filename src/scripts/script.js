// * MARK: TOGGLE SEARCHABLE FIELDSETS
const searchableOptions = document.querySelectorAll(".searchable-options");

searchableOptions.forEach((item) => {
    const options = item.querySelectorAll(".searchable-options-list ul li");
    const selected = item.querySelector(".searchable-options-header p");

    options.forEach((li) => {
        const input = li.querySelector("input");
        const label = li.querySelector("label");

        input.addEventListener("change", () => {
            selected.textContent = label.textContent;
        });
    });

    const input = item.querySelector(".searchable-options-list search input")

    input.addEventListener("input", () => {
        options.forEach((option) => {
            const checkbox = option.querySelector("input");
            if (input.value != "") {
                if (checkbox.id.includes(input.value.trim().toLowerCase())) {
                    option.classList.remove("hidden");
                } else {
                    option.classList.add("hidden");
                }
            } else {
                option.classList.remove("hidden");
            }
        });
        console.log("Search: " + input.value.trim().toLowerCase());
    });

});

if (searchableOptions !== null) {
    searchableOptions.forEach((item) => {
        item.addEventListener("command", (event) => {
            if (event.command === "--toggle") {
                const button = event.target.querySelector(".searchable-options-header button svg");
                event.target.classList.toggle("open");
                button.classList.toggle("flip");
            }
        })
    });
}