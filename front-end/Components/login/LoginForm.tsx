import userService from "@/services/UserService";
import { useRouter } from "next/router";
import { FormEvent, useState } from "react";
import { json } from "stream/consumers";

const LoginForm: React.FC = () => {
    const router = useRouter();
    //Variables
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    //Errors
    const [usernameError, setUsernameError] = useState<string>("");
    const [emailError, setEmailError] = useState<string>("");
    const [passwordError, setPasswordError] = useState<string>("");
    const [status, setStatus] = useState<string>("");

    //Switch between login and register
    //If isLogin == true => it's the login page.
    //If isLogin == false => it's the register page.
    const [isLogin, setIsLogin] = useState<boolean>(true);

    const validateLogin = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let result = true;

        if (email.trim() == "" && emailRegex.test(email)) {
            setEmailError("Email cannot be empty.");
            result = false;
        }

        if (password.trim() == "") {
            setPasswordError("Password cannot be empty.")
            result = false;
        }

        return result;
    }

    const validateRegister = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let result = true;

        if (username.trim() == "") {
            setUsernameError("Username cannot be empty.")
            result = false;
        }

        if (email.trim() == "" || !emailRegex.test(email)) {
            setEmailError("Email cannot be empty.");
            result = false;
        }

        if (password.trim() == "") {
            setPasswordError("Password cannot be empty.")
            result = false;
        }

        return result;
    }

    const clearErrors = () => {
        setEmailError("");
        setPasswordError("");
    }

    const handleLogin = async(e: FormEvent) => {
        e.preventDefault();

        clearErrors()
        if (!validateLogin()) return;

        const response = await userService.logIn(email, password);
        if (!response || response.status) {
            setEmailError("Email or password is wrong.");
            return;
        }

        localStorage.setItem('loggedInUser', JSON.stringify({
            token: response.token,
            username: response.username,
            email: response.email,
            role: response.role
        }));

        setStatus(`Succesfully logged in! Redirecting you to the homepage in 2 seconds...`);
        setTimeout(() => {
            setStatus(`Succesfully logged in! Redirecting you to the homepage in 1 second...`);
        }, 1000);
        setTimeout(()=> {
            router.push('/');
        }, 2000);

    }

    const handleRegister = async(e: FormEvent) => {
        e.preventDefault();

        clearErrors();
        if (!validateRegister()) return;

        const response = await userService.createUser(username, email, password);
        if (!response) {
            setEmailError("A user already exists with this email.");
            return;
        }

        localStorage.setItem("loggedInUser", JSON.stringify({
            token: response.token,
            username: response.username,
            email: response.email,
            role: response.role
          }));

          setStatus(`Succesfully registered! Redirecting you to the homepage in 2 seconds...`);
          setTimeout(() => {
              setStatus(`Succesfully registered! Redirecting you to the homepage in 1 second...`);
          }, 1000);
          setTimeout(()=> {
              router.push('/');
          }, 2000);

    }

    const formClass = "panel mx-auto flex w-full max-w-md flex-col p-8 max-lg:p-6";
    const switchRow = "mt-6 flex items-center justify-center gap-3 border-t border-neutral-700 pt-6 text-sm text-neutral-300";
    const switchButton = "font-semibold uppercase tracking-widest text-blue-400 transition-colors hover:text-white";

    return (
        <>
        {isLogin && <div className="w-full">
            <form onSubmit={(e) => handleLogin(e)} className={formClass}>
                <p className="eyebrow">Welcome back</p>
                <h1 className="section-title mb-8 mt-2">Login</h1>
                <label htmlFor="login-email" className="field-label">
                    Email
                </label>
                <input id="login-email" type="text" autoComplete="email" className="field mb-5" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                <label htmlFor="login-password" className="field-label">
                    Password
                </label>
                <input id="login-password" type="password" autoComplete="current-password" className="field mb-6" value={password} onChange={(e) => setPassword(e.target.value)}></input>
                <button type='submit' className="btn-primary">Login</button>

                <div className="mt-4 space-y-1 text-sm" aria-live="polite">
                    {emailError && <p className="text-red-400">{emailError}</p>}
                    {passwordError && <p className="text-red-400">{passwordError}</p>}
                    {status && <p className="text-green-400">{status}</p>}
                </div>

                <div className={switchRow}>
                    <p>
                        Don't have an account?
                    </p>
                    <button onClick={() => setIsLogin(false)} className={switchButton}>
                        Register
                    </button>
                </div>
            </form>
        </div>}
        
        {!isLogin && <div className="w-full">
            <form 
                onSubmit={(e) => handleRegister(e)} 
                className={formClass}>
                <p className="eyebrow">New here</p>
                <h1 className="section-title mb-8 mt-2">Register</h1>
                <label htmlFor="register-username" className="field-label">
                    Username
                </label>
                <input id="register-username" type="text" autoComplete="username" className="field mb-5" value={username} onChange={(e) => setUsername(e.target.value)}></input>
                <label htmlFor="register-email" className="field-label">
                    Email
                </label>
                <input id="register-email" type="text" autoComplete="email" className="field mb-5" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                <label htmlFor="register-password" className="field-label">
                    Password
                </label>
                <input id="register-password" type="password" autoComplete="new-password" className="field mb-6" value={password} onChange={(e) => setPassword(e.target.value)}></input>
                <button type='submit' className="btn-primary">Register</button>

                <div className="mt-4 space-y-1 text-sm" aria-live="polite">
                    {usernameError && <p className="text-red-400">{usernameError}</p>}
                    {emailError && <p className="text-red-400">{emailError}</p>}
                    {passwordError && <p className="text-red-400">{passwordError}</p>}
                    {status && <p className="text-green-400">{status}</p>}
                </div>

                <div className={switchRow}>
                    <p>
                        Already have an account?
                    </p>
                    <button onClick={() => setIsLogin(true)} className={switchButton}>
                        Login
                    </button>
                </div>
            </form>
        </div>}
        </>
    );
}

export default LoginForm;