import { Link } from "react-router-dom";
import { Search } from "./Search";

export const Header = () => {
    return (
        <header className="flex h-24 bg-bg-element items-center shadow-black/10 shadow-lg pl-20">
            <Link to={'/'} className="hover:scale-90">
                <img src="logo.png" alt="Logo" className="h-12" />
            </Link>
            <Link to={'/'} className="text-brand ml-32 pl-4 pr-4 h-full flex justify-center items-center font-semibold font border-b-4 hover:bg-brand hover:text-bg-element transition-all duration-300">
                Inicio
            </Link>
            <Search />
        </header>
    )
};