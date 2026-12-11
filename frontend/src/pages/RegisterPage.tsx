import useAuthForm from "../hooks/useAuthForm"
import AuthFormComponent from "../components/AuthFormComponent";

export default function RegisterPage() {
    const auth = useAuthForm("register");
    return <div className="CenterContent">
        <AuthFormComponent {...auth} currentPage="register" nextPage="login"/>
    </div>
}