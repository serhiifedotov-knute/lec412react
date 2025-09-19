import { useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';

/*
Three options how to create web-sites:
- Static page rendering
- Server side rendering
- Client side rendering

*/

function App() {

  let name = 'Oleg';

  let [counter, changeCounter] = useState(0);
  let [counter2, changeCounter2] = useState(0);

  console.log(`This command is executed in browser. 2+2=${2 + 2}`)


  if (counter == 15) {
    return (
      <>
        Break exit app earlier because counter is too big
      </>
    )
  }

  if (window.location.pathname == '/diary') {
    return <>
      Notebook movie with Gosling
    </>
  }

  function counterIncrease() {
    counter = counter + 1;
    changeCounter(counter);
    console.log(`Counter = ${counter}`);
  }

  function counter2Increase() {
    counter2 = counter2 + 1;
    changeCounter2(counter2);
    console.log(`Counter = ${counter2}`);

    /*
    document.getElementById('counter1').innerHTML = `counter=${counter}`);
    document.getElementById('sum').innerHTML = `counter=${counter+counter2}`);
    
    */
  }
  console.log(`Re-render whole HTML`);

  let sum = counter + counter2;
  return (
    <>
      <p>
        Hello, {name}
      </p>
      <p>
        2+2 = {4}
      </p>
      <p>
        3*3 = {3 * 3}
      </p>
      <p>
        Counter={counter}
      </p>
      <button onClick={counterIncrease}>
        +1
      </button>
      <p>
        Counter2={counter2}
      </p>
      <button onClick={counter2Increase}>
        +1
      </button>
      <p>
        Sum = {counter + counter2}
        Sum = {sum}
      </p>

      <Button textInsideButton={"CLick me from App.js"}></Button>


      <Card name={'Serhii'} imageUrl={'https://img.freepik.com/premium-photo/fig-jam_545377-5053.jpg'} mark={93} />
      <Card name={'Oleg'} imageUrl={'https://img.freepik.com/premium-photo/fig-jam_545377-5053.jpg'} mark={33} />

      <Card name={'Inna'} imageUrl={'https://img.freepik.com/premium-photo/fig-jam_545377-5053.jpg'} mark={63} />

      <Card name={'Olga'} imageUrl={'https://img.freepik.com/premium-photo/fig-jam_545377-5053.jpg'} mark={83} />

      <Card name={'Maksym'} imageUrl={'https://img.freepik.com/premium-photo/fig-jam_545377-5053.jpg'} mark={91} />

    </>
  );
}

export default App;
