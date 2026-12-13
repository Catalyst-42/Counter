const maxCount = Number(document.querySelector('script[count]').getAttribute('count'));
const maxWord = document.querySelector('script[word]').getAttribute('word');

let topics = [];

function appendTopic(text) {
    topics.push({
        text,
        className: 'color-secret'
    });
}

function decompose(count) {
    const factors = [];

    for (let divisor = 2; divisor * divisor <= count; divisor++) {
        while (count % divisor === 0) {
            factors.push(divisor);
            count /= divisor;
        }
    }

    if (count > 1) factors.push(count);

    return factors;
}

function primesCheck(factors) {
    if (factors.length === 1) {
        appendTopic('Простое число');
        return true;
    }

    if (factors.length === 2) {
        appendTopic('Полупростое число');
        return true;
    }

    return false;
}

function fibonacciCheck(count) {
    const a = Math.sqrt(5 * count ** 2 + 4);
    const b = Math.sqrt(5 * count ** 2 - 4);

    if (Number.isInteger(a) || Number.isInteger(b)) {
        appendTopic('Число Фибоначчи');
        return true;
    }

    return false;
}

function catalanCheck(count) {
    let catalan = 1;
    let i = 0;

    while (catalan < count) {
        catalan = catalan * 2 * (2 * i + 1) / (i + 2);
        i++;
    }

    if (catalan === count) {
        appendTopic('Число Каталана');
        return true;
    }

    return false;
}

function factorialCheck(count) {
    if (count === 1) {
        appendTopic('0!');
        return true;
    }

    let factorial = 1;

    for (let i = 2; factorial < count; i++) {
        factorial *= i;

        if (factorial === count) {
            appendTopic(`${i}!`);
            return true;
        }
    }

    return false;
}

function squareCheck(count, factors) {
    const root = Math.sqrt(count);

    if (!Number.isInteger(root) || count < 4)
        return false;

    if (factors.length === 2 && factors[0] === root && factors[1] === root) {
        return true;
    }

    appendTopic(`${root}<sup>2</sup>`);
    return true;
}

function decompositionCheck(factors) {
    if (factors.length <= 1)
        return false;

    let result = '';
    let power = 1;

    for (let i = 0; i < factors.length; i++) {
        if (factors[i] === factors[i + 1]) {
            power++;
            continue;
        }

        result += factors[i];

        if (power > 1)
            result += `<sup>${power}</sup>`;

        result += ' * ';
        power = 1;
    }

    appendTopic(result.slice(0, -3));

    return true;
}

function loadSecret(count) {
    if (count in window.secrets) {
        appendTopic(window.secrets[count]);
        return true;
    }

    return false;
}

function loadEmotion(count) {
    appendTopic(window.emotions[count % window.emotions.length]);
}

function LoadTopics(count = maxCount) {
    const $topics = $('.counter-topics');

    $topics.empty();
    topics = [];

    if (!Number.isSafeInteger(count) || count < 1) return;

    const factors = decompose(count);

    const hasSecret = loadSecret(count);
    const hasPrimes = primesCheck(factors);
    const hasFibonacci = fibonacciCheck(count);
    const hasCatalan = catalanCheck(count);
    const hasFactorial = factorialCheck(count);
    const hasSquare = squareCheck(count, factors);
    const hasDecomposition = decompositionCheck(factors);

    if (
        !hasSecret &&
        !hasPrimes &&
        !hasFibonacci &&
        !hasCatalan &&
        !hasFactorial &&
        !hasSquare &&
        hasDecomposition
    ) {
        loadEmotion(count);
    }

    topics.sort((a, b) =>
        b.text.replace(/<[^>]*>/g, '').length -
        a.text.replace(/<[^>]*>/g, '').length
    );

    topics.forEach(topic => {
        $topics.append(
            `<span class="${topic.className}">${topic.text}</span><br>`
        );
    });
}

function getWordForm(value) {
    const lastTwo = value % 100;
    const lastDigit = value % 10;

    if (lastTwo >= 11 && lastTwo <= 14)
        return 'раз';
    else if (lastDigit >= 2 && lastDigit <= 4)
        return 'раза';
    else
        return 'раз';
}

function updateTextDisplay(value) {
    $('.number-prefix').html(
        value !== maxCount ? '<span class="color-error">не</span> ' : ''
    );

    $('.counter-suffix').text(
        value === maxCount ? maxWord : getWordForm(value)
    );
}

$(document).ready(function () {
    const $input = $('.counter-input');
    const $display = $('.counter-display');

    function updateInput(value) {
        $input.css('width', value.toString().length + 'ch');
        updateTextDisplay(value);
        LoadTopics(value);
    }

    $input.val(maxCount);
    updateInput(maxCount);

    $input.on('input', function () {
        const raw = this.value.trim();
        const value = Number(raw);

        $input.css('width', raw.length + 'ch');

        if (!/^\d+$/.test(raw))
            return;

        if (!Number.isSafeInteger(value) || value > maxCount)
            return;

        updateTextDisplay(value);
        LoadTopics(value);
    });

    $display.on('wheel', function (event) {
        event.preventDefault();

        const raw = $input.val();
        let value = Number(raw);

        if (!/^\d+$/.test(raw))
            return;

        if (!Number.isSafeInteger(value) || value > maxCount || value < 0)
            return;

        const delta = event.originalEvent.deltaY;

        if (delta > 0 && value > 0)
            value--;
        else if (delta < 0 && value < maxCount)
            value++;
        else
            return;

        $input.val(value);
        updateInput(value);
    });
});
