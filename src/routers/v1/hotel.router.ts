import express from 'express';
import { createHotelHandler, getHotelByIdHandler } from '../../controllers/hotel.controller';
import { hotelSchema } from '../../validators/hotel.validator';
import { validateRequestBody } from '../../validators';


const hotelRouter = express.Router();

hotelRouter.post('/', validateRequestBody(hotelSchema), createHotelHandler); 
hotelRouter.get('/:hotelId', getHotelByIdHandler);


export default hotelRouter;