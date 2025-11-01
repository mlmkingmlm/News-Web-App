import react, {useState} from "react";
import { Link } from "react-router-dom";


export default function Navbar(props) {
  let [searchdata, setSearchdata] = useState("");
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <b onClick={(e)=>props.search(e, "")}>News - App</b>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item" onClick={(e)=>props.search(e, "")}>
                <Link className="nav-link active" aria-current="page" to="/">
                  All
                </Link>
              </li>
              <li className="nav-item" onClick={(e)=>props.search(e, "")}><Link className="nav-link" to="/education">Education</Link></li>
              <li className="nav-item" onClick={(e)=>props.search(e, "")}><Link className="nav-link" to="/entertainment">Entertainment</Link></li>
              <li className="nav-item" onClick={(e)=>props.search(e, "")}><Link className="nav-link" to="/sports">Sports</Link></li>
              <li className="nav-item" onClick={(e)=>props.search(e, "")}><Link className="nav-link" to="govt">Govt</Link></li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Others
                </Link>
                <ul className="dropdown-menu">
                  <li onClick={(e)=>props.search(e, "")}>
                    <Link className="dropdown-item" to="/bollywood">Bollywood</Link></li>
                  <li onClick={(e)=>props.search(e, "")}><Link className="dropdown-item" to="/hollywood">Hollywood</Link></li>
                  <li onClick={(e)=>props.search(e, "")}><hr className="dropdown-divider" /></li>
                  <li onClick={(e)=>props.search(e, "")}><Link className="dropdown-item" to="/crime">Crime</Link></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Language
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <button className="dropdown-item" onClick={()=>props.givelanguage("hi")}>Hindi</button></li>
                  <li><button className="dropdown-item" onClick={()=>props.givelanguage("en")}>English</button></li>
                </ul>
              </li>
            </ul>
            <form className="d-flex" role="search" onSubmit={(e)=>props.search(e, searchdata)}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
                onChange={(e)=>setSearchdata(e.target.value)}
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

    </>
  )
}