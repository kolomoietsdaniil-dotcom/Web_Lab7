function showLinks() {
    const links = Array.from(document.links);
    let output = '';
    links.forEach(link => {
        output += link.href + '\n';
    });
    document.getElementById('linksOutput').value = output;
}

function findIntegers() {
    const text = document.getElementById('regexText').value;
    const out = document.getElementById('intOutput');

   
    const regex = /(?<![.,\d])-?\b\d+\b(?![.,]\d)/g;
    const matches = text.match(regex);

    if (matches) {
        out.value = `Знайдено цілих чисел: ${matches.length}\nСписок: ${matches.join(', ')}`;
    } else {
        out.value = 'У введеному тексті цілих чисел не знайдено.';
    }
}


