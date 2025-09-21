import { Link } from "react-router-dom";

interface INavLinkButtonProps {

}

export const NavLinkButton = () => {
    return (
        <div>
            <Link to={'/'} className="
                text-brand
                pl-4 pr-4
                h-full
                flex
                justify-center
                items-center
                font-semibold
                font border-b-4
                hover:bg-brand
                hover:text-bg-element
                hover:border-none
                transition-all
                duration-300"
            >Inicio</Link>
        </div>
    )
};