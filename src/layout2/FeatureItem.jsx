import Btn from "./Btn";
import { useState } from "react";

const FeatureItem = ({title, description, url, url2,}) => {
    const [toggle, setToggle] = useState(false)
    const handleClick = () => {
        setToggle(prev => !prev)
    }

    return (
        <>
            <div className="feature-item" style={{background: `center/cover url(${toggle? url2 : url})`}}>
                <Btn onClick={handleClick} className={"featureBtn"}>PUSH</Btn>
                <h3>{title}</h3>
                <p>{description}</p>

            </div>

        </>
    )
}

export default FeatureItem
