const $ = (id) => document.getElementById(id);
let lines = [];
let headings = [];

$("file").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    lines = [];
    headings = [];
    $("tree").textContent = "";
    $("content").textContent = "";
    $("msg").textContent = "Reading...";

    try {
        const data = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data, isEvalSupported: false }).promise;

        for (let p = 1; p <= pdf.numPages; p++) {
            const page = await pdf.getPage(p);
            const { items } = await page.getTextContent();
            let text = "";
            let lastY = null;
            for (const item of items) {
                const y = item.transform[5];
                if (lastY !== null && Math.abs(y - lastY) > 3) {
                    lines.push(text);
                    text = "";
                }
                text += item.str;
                lastY = y;
            }
            lines.push(text);
        }

        findHeadings();
        showTree();
        $("msg").textContent = `${headings.length} headings found.`;
    } catch (err) {
        $("msg").textContent = "Error: " + err.message;
    }
};

// Chapter 1 / Unit 1 = chapter, 1.1 = topic, 1.1.1 = subtopic
function findHeadings() {
    lines.forEach((line, index) => {
        const t = line.trim();
        if (t.length > 90 || /\.{4,}/.test(t)) return; // skip contents pages

        let level = 0;
        const number = t.match(/^\d+((\.\d+){1,2})\.?\s+[A-Za-z]/);
        if (/^(chapter|unit)\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\b/i.test(t)) level = 1;
        else if (number) level = number[1].split(".").length;

        if (level) headings.push({ title: t, level, index });
    });
}

function showTree() {
    headings.forEach((h, i) => {
        const div = document.createElement("div");
        div.className = "item level" + h.level;
        div.textContent = h.title;
        div.onclick = () => {
            const next = headings.slice(i + 1).find((n) => n.level <= h.level);
            const end = next ? next.index : lines.length;
            $("content").textContent = lines.slice(h.index, end).join("\n");
        };
        $("tree").appendChild(div);
    });
}

async function copy(text) {
    if (!text) {
        $("msg").textContent = "Nothing to copy yet.";
        return;
    }
    try {
        await navigator.clipboard.writeText(text);
        $("msg").textContent = "Copied!";
    } catch {
        $("msg").textContent = "Copy failed. Select the text and copy it manually.";
    }
}

$("copyOutline").onclick = () =>
    copy(headings.map((h) => "  ".repeat(h.level - 1) + h.title).join("\n"));
$("copyText").onclick = () => copy($("content").textContent);