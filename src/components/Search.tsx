import { IoSearchSharp } from "react-icons/io5";

interface ISearchProps {
    placeholder: string;
}

export const Search = ({ placeholder = "Escribe un Placeholder" }: ISearchProps) => {
    return (
        <div className="flex relative items-center  focus:outline-brand max-w-[460px] w-full ml-4 mr-4">
            <IoSearchSharp name="search" size={24} className="absolute m-4 text-text-main" />
            <input type="search" name="Buscar" placeholder={placeholder} className="
                p-4 pl-12
                bg-bg-page
                bg-none rounded-2xl
                w-full
                h-full
                border-[1px]
                border-text-main/20
                focus:outline-brand
            "/>
        </div>
    )
};