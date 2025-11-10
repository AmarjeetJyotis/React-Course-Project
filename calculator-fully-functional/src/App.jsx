import { useState } from "react";
import styles from "./App.module.css";
import ButtonContainer from "./components/ButtonContainer";
import Display from "./components/Display";

function App() {
  const [calVal, setCalVal] = useState("");
  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
      return;
    } else if (buttonText === "=") {
      try {
        // eslint-disable-next-line no-eval
        const result = eval(calVal);
        setCalVal(result.toString());
      } catch (error) {
        setCalVal("Error");
      }
      return;
    } else {
      setCalVal((prevVal) => {
        if (prevVal === "0" || prevVal === "Error") {
          return buttonText;
        } else {
          return prevVal + buttonText;
        }
      });
    }
  };
  return (
    <center>
      <div className={styles.calucaltor}>
        <Display displayValue={calVal} />
        <ButtonContainer onButtonClick={onButtonClick} />
      </div>
    </center>
  );
}

export default App;
