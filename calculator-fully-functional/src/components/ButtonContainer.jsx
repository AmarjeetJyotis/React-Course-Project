import React from "react";
import styles from "./ButtonContainer.module.css";
export default function ButtonContainer({onButtonClick }) {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <>
      <div className={styles.buttonsContainer} id="button-container">
        {buttonNames.map((item) => {
          return (
            <button
              className={styles.button}
              onClick={() => onButtonClick(item)}
            >
              {item}
            </button>
          );
        })}
      </div>
    </>
  );
}
