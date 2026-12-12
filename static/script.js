const maxCount = document.querySelector('script[count]').getAttribute('count');
let doDecomposition = true;

let isPrime = false;
let isHalfPrime = false;
let isFibonacci = false;
let isFactorial = false;
let isCatalan = false;
let isSquare = false;
let isSecret = false;
let topics = 0;

function factorial(n) {
    if (n == 0) return 1;

    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
    }

    return fact;
}

function decompose(count) {
    let d = 2;
    let divs = [];
    let root = count ** .5;

    while (count > 1) {
        if (count % d == 0) {
            count /= d;
            divs.push(d);
        } else {
            if (d == 2) d++;
            else d += 2;

            if (d > root) {
                divs.push(count);
                return divs;
            }
        }
    }

    return divs;
}

function PrimesCheck(count) {
    isPrime = false;
    isHalfPrime = false;

    let decomposition = decompose(count);
    if (decomposition.length == 1) {
        isPrime = true;
        $('p').first().append('<br><span class="color-primary">Простое число</span>') && topics++;
    }
    if (decomposition.length == 2) {
        isHalfPrime = true;
        $('p').first().append('<br><span class="color-primary">Полупростое число</span>') && topics++;
    }
}

function FibonacciCheck(count) {
    isFibonacci = false;

    let a = Math.sqrt(5 * count ** 2 + 4);
    if (a == Math.round(a)) {
        isFibonacci = true;
    } else {
        let b = Math.sqrt(5 * count ** 2 - 4);
        if (b == Math.round(b)) {
            isFibonacci = true;
        }
    }

    if (isFibonacci) $('p').first().append('<br><span class="color-primary">Число Фибоначчи</span>') && topics++;
}

function CatalanCheck(count) {
    isCatalan = false;

    let i = 0;
    let catalan = 0;

    while (true) {
        catalan = factorial(2 * i) / (factorial(i) * factorial(i + 1));

        if (catalan > count) break;
        else if (catalan == count) {
            isCatalan = true;
            break;
        } else i++;
    }

    if (count == 1) isCatalan = true;
    if (isCatalan) $('p').first().append('<br><span class="color-primary">Число Каталана</span>') && topics++;
}

function FactorialCheck(count) {
    isFactorial = false;

    if (count == 1) {
        isFactorial = true;
        $('p').first().append('<br><span class="color-primary">0!</span>') && topics++;
    } else {
        let i = 2;
        let sum = 1;
        while (sum <= count) {
            sum *= i;
            if (sum == count) {
                isFactorial = true;
                $('p').first().append(`<br><span class="color-primary">${i}!</span>`) && topics++;
            }
            i++;
        }
    }
}

function SquareCheck(count) {
    isSquare = false;

    let root = count ** .5;
    if (root == Math.round(root)) {
        isSquare = true;
        if (count < 4) return;
        $('p').first().append(`<br><span class="color-primary">${root}<sup>2</sup></span>`) && topics++;
    }
}

function LoadSecret(count) {
    isSecret = false;

    if (count in window.secrets) {
        isSecret = true;
        $('p').first().append(`<br><span class="color-secret">${window.secrets[count]}</span>`) && topics++;
    }
}

function LoadEmotion(count) {
    $('p').first().append(`<br><span class="color-primary">${window.emotions[count % (window.emotions.length - 1)]}</span>`);
}

function DecompositionCheck(count) {
    let decomposition = decompose(count);
    if (isPrime || isFactorial || isSquare) return;

    let textLine = '';
    let power = 1;
    for (let i = 0; i < decomposition.length; i++) {
        if (decomposition[i] == decomposition[i + 1]) {
            power++;
        } else {
            if (power > 1) {
                textLine += decomposition[i] + `<sup>${power}</sup> * `;
            } else textLine += decomposition[i] + ' * ';
            power = 1;
        }
    }

    textLine = textLine.slice(0, -2);
    $('p').first().append(`<br><span class="color-primary">${textLine}</span>`);
}

function LoadTopics(count = maxCount) {
    topics = 0;

    LoadSecret(count);
    PrimesCheck(count);

    FibonacciCheck(count);
    CatalanCheck(count);
    FactorialCheck(count);
    SquareCheck(count);

    if (doDecomposition) DecompositionCheck(count);
    if (!topics) LoadEmotion(count);
}

$(document).ready(LoadTopics());

function handleMouseWheel(event) {
    const counter = $(this);
    const value = counter.val();

    if (!RegExp(/^\d+$/).test(value) || parseInt(value) > maxCount || parseInt(value) < 0) return;

    const delta = -event.originalEvent.wheelDelta / 120;

    if (delta > 0 && parseInt(value) < maxCount) {
        counter.val(parseInt(value) + 1);
    } else if (delta < 0 && parseInt(value) > 0) {
        counter.val(parseInt(value) - 1);
    }

    updateCounterDisplay(counter.val());
    LoadTopics(counter.val());
}

function handleInput(event) {
    const counter = $(this);
    const value = counter.val();

    if (!RegExp(/^\d+$/).test(value) || parseInt(value) > maxCount || parseInt(value) < 0) return;

    updateCounterDisplay(value);
    LoadTopics(value);
}

function updateCounterDisplay(value) {
    let word;
    if (value % 10 > 1 && value % 10 < 5 && (value % 100 < 12 || value % 100 > 15)) {
        word = 'раза';
    } else {
        word = 'раз';
    }

    let color;
    if (value == maxCount) {
        color = '';
    } else {
        color = '<span class="color-error">не</span>';
    }

    $('p').first().html(`Эту страницу просмотрели ${color} ${value} ${word}`);
}

$("#counter").bind("mousewheel", handleMouseWheel);
$("#counter").bind("input", handleInput);