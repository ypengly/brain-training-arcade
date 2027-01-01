import {$} from './ui/dom.js';
import {home} from './ui/home.js';
$('#nav').innerHTML='<button id="h">Home</button>';
$('#h').onclick=home;
home();
