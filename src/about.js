import './style.css';
import {header} from './header';
import { footer} from './footer';


document.querySelector('#footer').innerHTML = `${footer}`;
document.querySelector('#header').innerHTML = `${header('about')}`;
