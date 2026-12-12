const byId = id => document.getElementById(id);
const dialog = document.querySelector("dialog");
const viewer = document.querySelector("iframe");
let selectedNote;

byId("browse").onclick = () => dialog.showModal();
byId("close").onclick = () => dialog.close();

function showLibrary() {
    viewer.removeAttribute("src");
    byId("reader").hidden = true;
    byId("library").hidden = false;
    byId("heading").textContent = "Study notes";
    if (dialog.open) selectedNote.focus();
}

dialog.onclose = showLibrary;
byId("back").onclick = showLibrary;
for (const button of document.querySelectorAll("[data-note]")) {
    button.onclick = () => {
        selectedNote = button;
        const edition = byId("edition").value;
        const suffix = { en: "e", cn: "c", or: "o" }[edition];
        const url = `notes/compiled/${edition}/${button.dataset.note}-${suffix}.pdf`;
        byId("heading").textContent = button.textContent;
        byId("library").hidden = true;
        byId("reader").hidden = false;
        byId("download").href = url;
        viewer.src = url;
        byId("back").focus();
    };
}

// Orthographic views of three surfaces on the square [-1, 1] × [-1, 1].
const graphs = [
    { label: "Saddle", formula: "z = x² − y²", height: (x, y) => x*x - y*y },
    { label: "Paraboloid", formula: "z = x² + y²", height: (x, y) => x*x + y*y },
    { label: "Cone", formula: "z = √(x² + y²)", height: Math.hypot }
];
let graphIndex = 0;

function drawGraph() {
    const canvas = document.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const graph = graphs[graphIndex];
    byId("formula").textContent = graph.formula;
    canvas.setAttribute("aria-label", graph.label);
    const style = getComputedStyle(canvas);
    const color = name => style.getPropertyValue("--" + name);
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 600, 460);

    const base = [222, 310, 310][graphIndex];
    const scale = [133, 81, 125][graphIndex];
    const project = (x, y, z) => [300 + 158*x + 100*y, base + 42*x - 66*y - scale*z];
    const surface = (x, y) => project(x, y, graph.height(x, y));

    function path(points, stroke, width, fill) {
        ctx.beginPath();
        for (const point of points) ctx.lineTo(...point);
        if (fill) {
            ctx.closePath();
            ctx.fillStyle = fill;
            ctx.fill();
        }
        ctx.lineWidth = width;
        ctx.strokeStyle = stroke;
        ctx.stroke();
    }

    function axis(label, dx, dy) {
        ctx.save();
        ctx.translate(300, base);
        ctx.rotate(Math.atan2(dy, dx));
        const length = Math.hypot(dx, dy);
        ctx.setLineDash([6, 6]);
        const behind = dy < 0 ? Math.min(length, (440-base)*length/-dy) : length;
        path([[-behind, 0], [0, 0]], color("muted"), 1.2);
        ctx.setLineDash([]);
        path([[0, 0], [length, 0]], color("ink"), 1.35);
        path([[length-10, -4], [length, 0], [length-10, 4]], color("ink"), 1.35);
        ctx.restore();
        ctx.font = "italic 26px Times New Roman, serif";
        ctx.fillStyle = color("ink");
        ctx.fillText(label, 300 + dx + 9, base + dy + 4);
    }

    axis("x", 267, 267*42/158);
    const yEnd = graphIndex === 0 ? 222 : 270;
    axis("y", yEnd, -yEnd*.66);
    axis("z", 0, 32-base);

    // Paint from the far corner forward so the nearer folds hide the mesh behind them.
    const steps = 36;
    const step = 2 / steps;
    for (let j = 0; j < steps; j++) {
        const y = 1 - j*step;
        for (let i = 0; i < steps; i++) {
            const x = i*step - 1;
            path([surface(x, y), surface(x+step, y), surface(x+step, y-step), surface(x, y-step)],
                color("mesh"), 1.1, color("surface"));
        }
    }
    path([[300, base], [300, 34]], color("ink"), 1.35);
    ctx.beginPath();
    ctx.arc(300, base, 5.8, 0, 2*Math.PI);
    ctx.fillStyle = color("accent");
    ctx.fill();
}

byId("previous").onclick = () => {
    graphIndex = (graphIndex + graphs.length - 1) % graphs.length;
    drawGraph();
};
byId("next").onclick = () => {
    graphIndex = (graphIndex + 1) % graphs.length;
    drawGraph();
};
byId("theme").onclick = () => {
    const dark = document.documentElement.classList.toggle("dark");
    byId("theme").setAttribute("aria-pressed", dark);
    drawGraph();
};
drawGraph();
