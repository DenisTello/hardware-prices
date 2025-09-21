import { Link } from "react-router-dom";
import { Button } from "./Button";
import { Search } from "./Search";
import { NavLinkButton } from "./NavLinkButton";

export const Header = () => {
    return (
        <header className="flex bg-bg-element h-24 shadow-black/10 shadow-lg items-center justify-between pl-20 pr-20">
            <div className="flex gap-10 h-full ">
                <Link to={'/'} className="hover:scale-[1.15] flex items-center min-w-12"><img src="logo.png" alt="Logo" className="h-12" /></Link>
                <NavLinkButton />
            </div>
            <Search placeholder="Buscar Componentes" />
            <div className="flex gap-3">
                <Button title="Iniciar Sesion" fontSize="16" fontStyle="semibold" border="2" textColor="brand" />
                <Button title="Registrarse" fontSize="16" fontStyle="semibold" bgColor="brand" textColor="bg-element" />
            </div>
        </header>
    )
};