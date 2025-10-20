import styles from "./InputData.module.css";
function InputData({ Items, handleButton }) {
  return (
    <>
      <div className={`${styles.ButtonContainer} container`}>
        {Items.map((Item) => (
          <button
            type="button"
            className={`btn btn-light ${styles.but}`}
            onClick={() => handleButton(Item)}
          >
            {Item}
          </button>
        ))}
      </div>
    </>
  );
}

export default InputData;
