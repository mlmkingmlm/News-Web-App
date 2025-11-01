import React from 'react'
import { Link } from 'react-router-dom'
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';


function News(props) {
    return (
        <>
            {props.pic ? <div className="col-12 col-sm-6 col-md-4 col-lg-3 newscards mb-2">
                <div className="card">
                    <img src={props.pic} className="card-img-top" alt="image not found" />
                    <div className="card-body">
                        <h5 className="card-title">{props.title ? props.title.slice(0, 50) : props.title}</h5>
                        <p className="card-text">{props.description ? props.description.slice(0, 100) + "..." : "description not found"}</p>
                        <Link to={props.url} className="btn btn-primary">Read More</Link>
                    </div>
                </div>
            </div> : <Box sx={{ display: 'flex' }} className="justify-content-center m-5">
                <CircularProgress />
            </Box>
            }
        </>
    )
}

export default News
