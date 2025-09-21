interface IconsProps {
    name: string;
    size: number;
    className?: string;
};

export const Icon = ({ name, size = 24, className = "" }: IconsProps) => {
    return (
        <svg className={`fill-current ${className}`} width={size} height={size}>
            <use href={`/sprite.svg#${name}`} />
        </svg>
    )
};