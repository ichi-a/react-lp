import Btn from "./Btn"


const Contents = ({onMove}) => {
    return(
        <div className="contents">
            <Btn className="move_btn" onClick={() => onMove("Faq")}>ＦＡＱ</Btn>
            <Btn className="move_btn" onClick={() => onMove("Product")}>アニメーション</Btn>
            <Btn className="move_btn" onClick={() => onMove("ModalImg")}>商品紹介</Btn>
        </div>
    )
}

export default Contents
