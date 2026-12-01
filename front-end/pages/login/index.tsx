import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import LoginForm from "@/Components/login/LoginForm";

const LoginPage: React.FC = () => {
    return (
        <>
        <title>Login | Subvero</title>
        <Header/>
        <main className="page justify-center">
            <LoginForm/>
        </main>
        <Footer/>
        </>
    );
}

export default LoginPage;