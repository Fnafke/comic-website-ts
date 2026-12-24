import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import LoginForm from "@/Components/login/LoginForm";
import Seo from "@/Components/Seo";

const LoginPage: React.FC = () => {
    return (
        <>
        <Seo title="Login | Subvero" description="Log in to Subvero." />
        <Header/>
        <main className="page justify-center">
            <LoginForm/>
        </main>
        <Footer/>
        </>
    );
}

export default LoginPage;