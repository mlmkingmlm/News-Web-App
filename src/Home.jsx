import react, { useEffect, useState } from "react";
import axios from "axios";
import News from "./News";

export default function Home(props) {
    let [totelresult, setTotelresult] = useState([]);

    async function getapidata() {
        let url = `https://newsapi.org/v2/everything?q=${props.search.length>0?props.search:props.q}&language=${props.receivelan}&apiKey=3a0e6b9c227949e0a69ab8243908eee6`;
        try {
            let res = await axios.get(url);
            setTotelresult(res.data.articles);
        }
        catch (e) {
            console.log("error" + e);
        }
    }
    useEffect(() => {
        getapidata();
    }, [props.q, props.receivelan, props.search])
    return (
        <>
            <h2 className='bg-primary text-center mt-3 text-light'>{props.search.length>0?props.search:props.q}</h2>
            <div className="container-fluid">
                <div className="row">
                    {
                        totelresult.map((value, index) => {
                            return <News
                                key={index}
                                pic={value.urlToImage}
                                title={value.title}
                                description={value.description}
                                url={value.url}
                            />
                        })
                    }
                </div>
            </div>
        </>
    )
}