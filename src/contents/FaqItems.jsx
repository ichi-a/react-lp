import { useState } from "react";

const FaqItems = ({Q,A}) => {

const [faq, setFaq] = useState(false)

const handleFAQ = () => {
  setFaq(prev => !prev)
}

  return (
    <>
    <div className="faq-item">
      <p onClick={handleFAQ} className="faq-q">{Q}</p>
      <p className={`faq-a ${faq ? "show" : ""}`}>{faq && A }</p>
    </div>
    </>
  )
}

export default FaqItems;
