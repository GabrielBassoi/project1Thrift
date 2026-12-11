import useAuthForm from "../hooks/useAuthForm"
import AuthFormComponent from "../components/AuthFormComponent";

export default function LoginPage() {
    const auth = useAuthForm("login");
    return <div className="CenterContent">
        <AuthFormComponent {...auth} currentPage="login" nextPage="register" />
    </div>
}