import { useState } from "react";
import Button from "./Button";

const Calculadora = () => {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  const handleNumber = (num) => {
    if (waitingForSecondNumber) {
      setDisplay(String(num));
      setWaitingForSecondNumber(false);
    } else {
      setDisplay(display === "0" ? String(num) : display + num);
    }
  };

  const handleOperator = (op) => {
    setFirstNumber(parseFloat(display));
    setOperator(op);
    setWaitingForSecondNumber(true);
  };

  const handleEquals = () => {
    if (firstNumber === null || operator === null) return;
    const secondNumber = parseFloat(display);
    let result = 0;

    switch (operator) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "*":
        result = firstNumber * secondNumber;
        break;
      case "/":
        result = firstNumber / secondNumber;
        break;
      case "%":
        result = (firstNumber / 100) * secondNumber;
        break;

      default:
        return;
    }

    setDisplay(String(result));
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
  };

  const handleClear = () => {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
  };

  return (
    <div className="calculadora-container">
      <label className="resultado">Resultado: {display}</label>
      <div className="botonera">
        <button onClick={handleClear}>Clean</button>
        <button onClick={() => handleOperator("+")}>+</button>
        <button onClick={() => handleOperator("-")}>-</button>
        <button onClick={() => handleOperator("*")}>*</button>
        <button onClick={() => handleOperator("/")}>/</button>
        <button onClick={() => handleOperator("%")}>%</button>
        <Button onClick={() => handleNumber(1)}>1</Button>
        <Button onClick={() => handleNumber(2)}>2</Button>
        <Button onClick={() => handleNumber(3)}>3</Button>
        <Button onClick={() => handleNumber(4)}>4</Button>
        <Button onClick={() => handleNumber(5)}>5</Button>
        <Button onClick={() => handleNumber(6)}>6</Button>
        <Button onClick={() => handleNumber(7)}>7</Button>
        <Button onClick={() => handleNumber(8)}>8</Button>
        <Button onClick={() => handleNumber(9)}>9</Button>
        <Button onClick={() => handleNumber(0)}>0</Button>
        <button onClick={handleEquals}>=</button>
      </div>
    </div>
  );
};

export default Calculadora;
