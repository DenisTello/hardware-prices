import { Link } from "react-router-dom";

export const Home = () => {
    return (
        <>
            Hola Mundo
            <section>
                <Link to={'/a'} className="text-blue-600">Home</Link>
            </section>
        </>
    )
};