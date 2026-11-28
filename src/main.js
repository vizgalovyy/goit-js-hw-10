// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const journalList = document.querySelector('.order-log');

console.log(form, journalList);

const makeOrder = ({ value, delay, shouldResolve = true }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(value);
      } else {
        reject(value);
      }
    }, delay);
  });
};

const addOrderRow = nameOfDrink => {
  const newItem = document.createElement('li');
  newItem.classList.add('row - pending');
  newItem.textContent = `у роботі…`;
  journalList.append(newItem);
  return newItem;
};
