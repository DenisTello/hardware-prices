import { Header } from '../components/Header';
import { Map } from '../components/Map';

export const Home = () => {
    return (
        <>
            <Header />
            <Map coords={[-34.681355150178526, -58.71059387417192]} />
        </>
    )
};