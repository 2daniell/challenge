import { Response } from "express";

export class HttpResponse {

    public constructor(
        private readonly res: Response
    ) {}

    public send(status: number, body?: any): void {
        this.res.status(status).json(body);
    }

    public sendError(status: number, message: string, details?: string | string[]) {
    this.res.status(status).json({
        status: status,
        timestamp: new Date().toISOString(),
        error: message,
        details: details
    });
}


}