import React from "react";
import styles from "./Display.module.css";

export default function Display({displayValue}) {
  return (
    <>
      <input className={styles.display} id="display" type="text" value={displayValue}/>
    </>
  );
}
