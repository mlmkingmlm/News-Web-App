import React, { useState } from 'react'
import Navbar from './Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import News from "./News"
import Home from './Home'

function App() {
    let [language, setLanguage] = useState("en");
    function getlanguage(lan) {
        setLanguage(lan)
    }

    let [search, setSearch] = useState("");

    function getsearch(e, searchdata) {
        e.preventDefault();
        setSearch(searchdata)
    };
    return (
        <BrowserRouter>
            <Navbar givelanguage={getlanguage} search={getsearch} />
            <Routes>
                <Route path="/" element={<Home q="All" receivelan={language} search={search} />}></Route>
                <Route path="/" element={<Home q="All" receivelan={language} search={search} />}></Route>
                <Route path="/entertainment" element={<Home q="Entertainment" receivelan={language} search={search} />}></Route>
                <Route path="/education" element={<Home q="Education" receivelan={language} search={search} />}></Route>
                <Route path="/sports" element={<Home q="Sports" receivelan={language} search={search} />}></Route>
                <Route path="/govt" element={<Home q="Govt" receivelan={language} search={search} />}></Route>
                <Route path="/bollywood" element={<Home q="Bollywood" receivelan={language} search={search} />}></Route>
                <Route path="/hollywood" element={<Home q="Hollywood" receivelan={language} search={search} />}></Route>
                <Route path="/crime" element={<Home q="crime" receivelan={language} search={search} />}></Route>
            </Routes>
            <News />
        </BrowserRouter>
    )
}

export default App
