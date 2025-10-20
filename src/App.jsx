import InputData from "./components/Inputdata";
import styles from "./App.module.css";
import Display from "./components/Display";
import { useState } from "react";
function App() {
  let Items = [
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
    ".",
    "0",
  ];
  let [showValue, setValue] = useState("");
  const handleButton = (Item) => {
    if (Item === "C") {
      setValue("");
    } else if (Item === "=") {
      let result = eval(showValue);
      setValue(result);
    } else {
      showValue = showValue + Item;
      setValue(showValue);
    }
  };
  return (
    <div className={`${styles.container1}`}>
      <Display displayValue={showValue}></Display>
      <InputData Items={Items} handleButton={handleButton}></InputData>
    </div>
  );
}
export default App;
