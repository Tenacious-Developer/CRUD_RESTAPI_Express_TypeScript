import logger from "../config/logger.config";
import Hotel from "../db/models/hotel";
import { createHotelDTO } from "../dto/hotel.dto";
import { NotFoundError } from "../utils/errors/app.error";

export async function createHotel(hotelData: createHotelDTO) {
    const hotel = await Hotel.create({
        name: hotelData.name,
        address: hotelData.address,
        rating: hotelData.rating,
        hotel_type: hotelData.hotel_type
    });

    logger.info(`Hotel created with ID: ${hotel.id}`);
    return hotel;
}

export async function getHotelById(hotelId: number) {
    const hotel = await Hotel.findByPk(hotelId);    
    if (!hotel) {
        logger.error(`Hotel with ID: ${hotelId} not found`);
        throw new NotFoundError(`Hotel with ID: ${hotelId} not found`);
    }
    logger.info(`Hotel retrieved with ID: ${hotelId}`);
    return hotel;
}