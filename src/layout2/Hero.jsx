import Btn from "./Btn"


const Hero = () => {
const onClick = () => {
    alert("click")
}

    return (
        <section className="hero">
            <h2>ReactでLPサイトを作ろう</h2>
            <p>コンポーネント思考を学びながら実践的に理解できます。</p>
            <Btn className={"hero-btn"} onClick={onClick}>
                詳しく見る
            </Btn>
            {/* <button className="hero-btn">詳しく見る</button> */}
        </section>
    )
}

export default Hero
