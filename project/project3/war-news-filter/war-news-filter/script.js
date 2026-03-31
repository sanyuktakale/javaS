// Mock Indian War & Security News Data
const newsData = [
    {
        title: "Ceasefire talks along Line of Control",
        category: "military",
        summary: "Talks between India and Pakistan aim to reduce border tensions in Kashmir."
    },
    {
        title: "Army deploys additional troops in border areas",
        category: "military",
        summary: "Indian Army increases surveillance and troop presence in sensitive regions."
    },
    {
        title: "Relief camps set up for displaced civilians",
        category: "humanitarian",
        summary: "Government establishes camps in border villages for affected families."
    },
    {
        title: "Medical aid sent to conflict-affected zones",
        category: "humanitarian",
        summary: "Health teams and emergency supplies dispatched to border districts."
    },
    {
        title: "Drone activity detected near border",
        category: "military",
        summary: "Security forces intercept suspected surveillance drones."
    },
    {
        title: "Children relocated from high-risk villages",
        category: "humanitarian",
        summary: "Authorities move children to safer locations amid rising tensions."
    }
];

// Function to render news based on category
function renderNews(category = "all") {
    const container = document.getElementById("newsContainer");

    const filteredNews = category === "all"
        ? newsData
        : newsData.filter(article => article.category === category);

    if (filteredNews.length === 0) {
        container.innerHTML = `<p>No news available for this category.</p>`;
        return;
    }

    const newsHTML = filteredNews.map(article => `
        <div class="news-card">
            <span class="category">📌 ${article.category.toUpperCase()}</span>
            <h3>${article.title}</h3>
            <p>${article.summary}</p>
        </div>
    `).join("");

    container.innerHTML = newsHTML;
}

// Event listeners for filter buttons
document.querySelectorAll(".filter-buttons button").forEach(button => {
    button.addEventListener("click", (e) => {
        const category = e.target.dataset.category;
        renderNews(category);
    });
});

// Initial load
document.addEventListener("DOMContentLoaded", () => {
    renderNews("all");
});