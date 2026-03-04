import Btn from "../layout2/Btn";
import ImgAnime from "./ImgAnime";

const imgList = [
  {
    baseImg: "public/imgs/black.jpg",
    trasImg: "public/imgs/jelly.jpg",
    text:"くらげ売ってます"
  },
  {
    baseImg: "public/imgs/sunset3.jpg",
    trasImg: "public/imgs/star.jpg",
    text: "ここで捕まえました"
  },
]


const ModalImg = ({onBack}) => {

  return(
    <div className="imgSection">
      <div className="prod">商品紹介</div>

    {imgList.map((img,i) => (
      <ImgAnime key={i} {...img} />
    ))}
    <Btn onClick={() => onBack("Home")} className="back-btn">戻る</Btn>
    </div>
  )
}

export default ModalImg;
