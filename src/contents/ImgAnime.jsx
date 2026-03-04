import { useState } from "react";


const ImgAnime = ({baseImg, trasImg, text}) => {
  const [anime, setAnime] = useState(false)

  const handleImgAnime = (boo) => {
    setAnime(boo)
  };

  return (
    <>
      <div className={`tras-btn ${anime ? "true-btn": "false-btn"}`} onMouseOver={() => handleImgAnime(true)}
        onMouseOut={() => handleImgAnime(false)}>{text}</div>
      <div className="img-wrap">
      <img src={baseImg} alt=""
        className={`base ${anime ? "true-base": "false-base"}`} />
      <img src={trasImg} alt=""
        className={`tras ${anime ? "true-tras": "false-tras"}`}  />
    </div>
    </>
  )
}

export default ImgAnime
