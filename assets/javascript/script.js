function showArrows(event) {
    const btn = event.currentTarget;

    // Disable the button
    btn.remove();

    // Your existing logic
    console.log("Button clicked, now disabled");

}

/*function showArrows(event) {
    const node = event.currentTarget;

    // Remove existing arrows (avoid duplicates)
    const existing = node.querySelector(".arrow-container");
    if (existing) {
        existing.remove();
        return;
    }

    const container = document.createElement("div");
    container.className = "arrow-container";

    const directions = [
        { cls: "top",    symbol: "↑" },
        { cls: "bottom", symbol: "↓" },
        { cls: "left",   symbol: "←" },
        { cls: "right",  symbol: "→" }
    ];

    directions.forEach(dir => {
        const btn = document.createElement("button");
        btn.className = `arrow ${dir.cls}`;
        btn.innerHTML = dir.symbol;

        btn.onclick = (e) => {
            e.stopPropagation(); // prevent re-triggering parent click
            console.log("Clicked:", dir.cls);
        };

        container.appendChild(btn);
    });

    node.appendChild(container);
}
*/