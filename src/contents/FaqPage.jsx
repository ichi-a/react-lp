
import Btn from "../layout2/Btn";
import FaqItems from "./FaqItems";

const faqList =[
  {
    Q: "親から子にデータを渡すには？",
    A: "Propsを使う"
  },
  {
    Q: "条件分岐で表示を切り替えるには？",
    A: "&&か三項演算子を使う"
  },
  {
    Q: "再レンダリングとは？",
    A: "Stateが変わるたびにUIを書き直す仕組み"
  },
  {
    Q: "FAQはなんの略？",
    A: "Frequently Asked Questions (よくある質問)"
  }
]


const FaqPage = ({onBack}) => {

  return (
    <>
    <div className="faq">
      {faqList.map((v,i) => (
        <FaqItems key={i} {...v} />
      ))}
      <img src="public\imgs\react-img.jpg" alt="" />
      <Btn onClick={() => onBack("Home")} className="back-btn">戻る</Btn>

    </div>

    </>
  )
}

export default FaqPage;
