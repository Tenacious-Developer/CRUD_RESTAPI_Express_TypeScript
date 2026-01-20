import { createHotelDTO } from "../dto/hotel.dto";
import { createHotel , getHotelById} from "../repositories/hotel.repositories";   

export async function createHotelService(hotelData: createHotelDTO) {
    const hotel = await createHotel(hotelData);
    return hotel;
}

export async function getHotelByIDService(hotelId: number) {
    const hotel = await getHotelById(hotelId);
    return hotel;
}