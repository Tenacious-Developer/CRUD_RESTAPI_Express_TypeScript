import { Request, Response, NextFunction } from "express";
import { createHotelService, getHotelByIDService } from "../services/hotel.service";

export async function createHotelHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await createHotelService(req.body);
    res.status(201).json({
        message: "Hotel created successfully",
        data: hotelResponse,
        success: true,
    });
}

export async function getHotelByIdHandler(req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getHotelByIDService(Number(req.params.hotelId));
    res.status(200).json({
        message: "Hotel retrieved successfully",
        data: hotelResponse,
        success: true,
    });
}