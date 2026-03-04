
import FeatureItem from "./FeatureItem";
// import tori from "./tori.jpg"

const features = [
    {
        title: "高速な開発",
        description: "Vite + Reactで爆速開発を体験できます。",
        url: "public/imgs/lion3.jpg",
        url2: "public/imgs/sunset3.jpg",
    },
    {
        title: "コンポーネント思考",
        description: "UIを部品として再利用できます。",
        url: "public/imgs/lion2.jpg",
        url2: "public/imgs/sunset2.jpg",
    },
    {
        title: "モダンな構成",
        description:"最新の開発体験を学べます。",
        url: "public/imgs/lion.jpg",
        url2: "public/imgs/sunset.jpg",
    },
]


const FeatureList = () => {
    return (
        <>
        <section className="feature-list">
            {features.map((f,i) => (
                <FeatureItem key={i} title={f.title}
                description={f.description} url={f.url}
                url2={f.url2}/>
            ))}
        </section>
        </>
    )
}

export default FeatureList
