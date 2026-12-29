const setPopup = display => document.getElementById("popup").style.display = display;
function showPopup() { setPopup("flex"); }
function closePopup() { setPopup("none"); }

function copyPost() {
    const text = `🚀 I just made my FIRST Open Source Contribution!

From understanding GitHub to creating my first Pull Request — this feels unreal 🤯

✅ My name is now LIVE on a real website
✅ My GitHub graph just turned GREEN
✅ And this is just the beginning!

Huge thanks to @Parul Prashar for making this beginner-friendly 🚀

If you're starting out, THIS is your sign to begin.

🔗 Check it out: https://parulprashar.github.io/Hall-of-PRs/
🎥 Tutorial I followed: https://www.youtube.com/watch?v=DPShl8GWqS8

#FirstPR #OpenSource #GitHub #LearningInPublic`;
    navigator.clipboard.writeText(text)
        .then(() => alert("Copied! Now paste it on LinkedIn 🚀"))
        .catch(() => alert("Couldn't copy the post. Please try again."));
}

function animateCounter(finalCount) {
    const counter = document.getElementById("counter-number");
    const step = Math.ceil(finalCount / 30);
    let current = 0;
    const interval = setInterval(() => {
        current = Math.min(current + step, finalCount);
        counter.textContent = current;
        if (current === finalCount) clearInterval(interval);
    }, 30);
}

// Owner first, then everyone else newest to oldest (reverse HTML order)
function sortContributors(grid, cards) {
    const owner = grid.querySelector("#owner");
    const others = cards.filter(card => card !== owner).reverse();
    grid.append(...(owner ? [owner] : []), ...others);
}

function filterContributors(cards, query) {
    cards.forEach(card => {
        const name = card.querySelector(".name") || card.querySelector("h2");
        card.hidden = !name?.textContent.trim().toLowerCase().includes(query);
    });
    return cards.some(card => !card.hidden);
}

function initializeContributors() {
    const grid = document.querySelector(".contributors-grid");
    const search = document.getElementById("contributor-search");
    const noResults = document.getElementById("no-contributors-message");
    if (!grid || !search || !noResults) return;

    const cards = [...grid.querySelectorAll(".card")];
    sortContributors(grid, cards);

    search.addEventListener("input", () => {
        noResults.hidden = filterContributors(cards, search.value.trim().toLowerCase());
    });
}

initializeContributors();
window.addEventListener("load", () => animateCounter(document.querySelectorAll(".card").length));