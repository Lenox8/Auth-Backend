import { NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import * as bcrypt from 'bcrypt'

export class BcryptMiddleware implements NestMiddleware{

    async use(req: Request, res: Response, next: NextFunction){
        if (req.body.password) {
            const salt = await bcrypt.genSalt(10)
            req.body.password = await bcrypt.hash(req.body.password, salt)
        }
        next()
    }
}