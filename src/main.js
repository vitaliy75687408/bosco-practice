import './style.css';
import {header} from './header';
import { footer} from './footer';


document.querySelector('#footer').innerHTML = `${footer}`;
document.querySelector('#header').innerHTML = `${header('home')}`;

// ===== Лічильник =====
let counter = 0;

incrementBtn.addEventListener('click', () => {
    counter++;
    counterValue.textContent = counter;
});

decrementBtn.addEventListener('click', () => {
    counter--;
    counterValue.textContent = counter;
});

resetBtn.addEventListener('click', () => {
    counter = 0;
    counterValue.textContent = counter;
});
