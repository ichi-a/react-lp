import Btn from "../layout2/Btn";
import { useState } from "react";
const Product = ({onBack}) => {

  const [move, setMove] = useState(false)
  const handleMove = () => {
    setMove(true)
  }
  const handleOff = () => {
    setMove(false)
  }


  return (
    <div className={`Product ${move ? "trueProduct" : "falseProcuct"}`}>
      <div className={`moveImgItem ${move && "true-moveImgItem"}`}onMouseOver={() => handleMove()} onMouseOut={() => handleOff()}>
      <img src="public/imgs/black.jpg" alt=""
      className={`moveImg ${move ? "trueMove" : "falseMove"}`} />
      <img src="public\imgs\jelly.jpg" alt=""
      className={`moveImg ${move ? "trueMove2": "falseMove2"}`} />
      </div>
      <Btn onClick={() =>onBack("Home")} className="back-btn">戻る</Btn>
    </div>
  );
}

export default Product;
