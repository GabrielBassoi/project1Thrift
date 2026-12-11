import { Link } from "react-router-dom"

export default function PageNotFound() {
    return <div className="CenterContent">
        <h2>Page Not Found | </h2>
        <br />
        <Link style={{paddingLeft:16}} to="/" >Home Page</Link>
    </div>
}