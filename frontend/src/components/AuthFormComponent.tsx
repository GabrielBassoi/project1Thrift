import { useNavigate } from "react-router-dom";
import type { AuthFormComponentProps} from "../types/authTypes";

export default function AuthFormComponent({
    formData,
    handleOnChange,
    handleOnSubmit,
    currentPage,
    nextPage,
    postResponse,
    loading,
}: AuthFormComponentProps) {
    const navigate = useNavigate();
    return (
        <div className="AuthPage">
            <h2>{currentPage}</h2>
            <form onSubmit={handleOnSubmit}>
                <input
                    placeholder="Enter your username"
                    type="text"
                    name="username"
                    id="username"
                    value={formData.username}
                    onChange={handleOnChange}
                    autoFocus
                />
                <br />

                <input
                    placeholder="Enter your password"
                    type="password"
                    name="password"
                    id="password"
                    value={formData.password}
                    onChange={handleOnChange}
                />
                <br />
                <button className="AuthButton" disabled={loading}>
                    {loading ? "Please wait..." : "Submit"}
                </button>
            </form>
            <p>{postResponse}</p>
            <button style={{marginTop:64}} className="AuthButton" onClick={() => navigate(`/${nextPage}`)}>
                {nextPage === "login"
                    ? "Go to login page"
                    : "Don't have an account? Register"}
            </button>
        </div>
    );
}
