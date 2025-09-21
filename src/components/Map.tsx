import { MapContainer, TileLayer } from 'react-leaflet'

interface IMapProps {
    coords: [number, number];
}

export const Map = ({ coords }: IMapProps) => {
    return (
        <div className='max-w-4xl w-full m-4'>
            <MapContainer center={coords} zoom={13} scrollWheelZoom={true} className='h-[400px] w-full rounded-2xl'>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
            </MapContainer>
        </div>
    )
};