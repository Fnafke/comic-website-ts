const Footer: React.FC = () => {
    return (
        <footer className="mt-auto border-t border-neutral-800 bg-black py-8 text-center text-sm tracking-widest text-neutral-400">
            ©Fnafke {new Date().getFullYear()}
        </footer>
    )
}

export default Footer