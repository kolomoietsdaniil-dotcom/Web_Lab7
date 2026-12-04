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


function processArray() {
    const n = parseInt(document.getElementById('arraySize').value, 10);
    const A = [];

    for (let i = 0; i < n; i++) {
        A.push(Math.floor(Math.random() * 10) + 1);
    }

    const initialStr = A.join(', ');
    const half = Math.floor(n / 2);

    for (let i = 0; i < n; i++) {
        if (i < half) {
            A[i] = A[i] * 2;
        } else {
            A[i] = A[i] * 3;
        }
    }

    document.getElementById('arrayOutput').value =
        `Початковий масив A (N=${n}): [${initialStr}]\n` +
        `Змінений масив A (1-ша пол. *2, 2-га *3): [${A.join(', ')}]`;
}