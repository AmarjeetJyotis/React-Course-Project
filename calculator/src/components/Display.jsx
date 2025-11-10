import React from "react";
import styles from "./Display.module.css";

export default function Display() {
  return (
    <>
      <input className={styles.display} id="display" type="text" />
    </>
  );
}
