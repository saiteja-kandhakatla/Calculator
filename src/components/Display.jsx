import styles from "./Display.module.css";

function Display({ displayValue }) {
  return (
    <input
      type="text"
      className={`${styles.InputText}`}
      readOnly
      value={displayValue}
    />
  );
}
export default Display;
