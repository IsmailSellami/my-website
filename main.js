function calculate() {
    let sa = Number(document.getElementById('sa').value);
    let kr = Number(document.getElementById('kr').value);
    let th = Number(document.getElementById('th').value);
    let ma = Number(document.getElementById('ma').value);
    let ep = Number(document.getElementById('ep').value);

    let reste = sa - (kr + th + ma + ep);

    document.getElementById('re').value = reste;
}

function goStats() {
    const data = {
        sa: Number(document.getElementById('sa').value),
        kr: Number(document.getElementById('kr').value),
        th: Number(document.getElementById('th').value),
        ma: Number(document.getElementById('ma').value),
        ep: Number(document.getElementById('ep').value),
        re: Number(document.getElementById('re').value)
    };

    localStorage.setItem("stats", JSON.stringify(data));
    window.location.href = "stats.html";
}
