import { Icon } from "./Icon";

export const Search = () => {
    return (
        <div className="flex relative items-center ">
            <Icon name="search" size={24} className="absolute m-4 text-text-main" />
            <input type="search" name="Buscar" id="123" placeholder="Buscar Componentes" className="p-4 bg-bg-page bg-none rounded-2xl focus:outline-brand w-full h-full" />
        </div>
    )
};