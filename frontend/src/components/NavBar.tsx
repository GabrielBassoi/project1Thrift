import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function NavBar() {
    const {currentUser, isAuthenticated, handleLogout} = useAuth();
    return (
        <div className="NavBar">
            <div>
                <Link style={{display:"flex"}} to={"/"}>
                    <img src="src/assets/images/logo.png" alt="logo" width={100}/>
                </Link>

                <h3 style={{margin:0}}>Thrift Happens</h3>
            </div>
            <div>
                {!isAuthenticated && (
                    <>
                        <Link className="AuthButton" to="/login">Login</Link>
                        <br />
                        <Link className="AuthButton" to="/register">Register</Link>
                    </>
                )}
                {currentUser?.role === "customer" && <Link className="AuthButton" to="/shop">Shop</Link>}
                {currentUser?.role === "admin" && <Link className="AuthButton" to="/admin">Inventory Management</Link>}

                {isAuthenticated && (
                    <>
                        <h3 style={{margin:0}}>Welcome {currentUser?.username}</h3>
                        <button className="AuthButton" onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </div>
    );
}