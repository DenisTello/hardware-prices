interface IButtonProps {
    title: string;
    fontStyle: "light" | "normal" | "medium" | "semibold" | "bold";
    fontSize: string;
    textColor: string;
    bgColor?: string;
    border?: string;
};

export const Button = ({ title = 'Agregar Titulo', fontSize = "16", fontStyle = "semibold", bgColor, textColor }: IButtonProps) => {
    return (
        <button className={`
            rounded-[8px]
            py-2.5 px-[18px]
            cursor-pointer
            hover:scale-105
            transition-all duration-200
            text-${textColor}
            text-[${fontSize}px]
            font-${fontStyle}
            ${bgColor ? `bg-${bgColor} border-${bgColor}` : 'bg-transparent border-2 border-current'}
            `}>{title}</button>
    );
};