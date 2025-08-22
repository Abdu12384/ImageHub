import { Router, Request, Response } from "express";
import { authController, imageController, userController } from "../di";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validateDto } from "../middlewares/validation.middleware";
import { CreateImageDto } from "../utils/dto/image/image.requst.dto";
import { ImageOrderRequstDto } from "../utils/dto/image/order.requst.dto";


class UserRoutes {
  public router: Router;
  constructor() {
    this.router = Router();
    this.initialRoutes();
  }
  initialRoutes(): void {
    this.router.get("/profile", authMiddleware, (req: Request, res: Response) => {
      userController.getUserProfile(req, res);
    })
    this.router.put("/image/reorder", authMiddleware, (req: Request, res: Response) => {
      imageController.updateImageOrder(req, res);
    })
    
    this.router.post("/image", authMiddleware,validateDto(CreateImageDto), (req: Request, res: Response) => {
      imageController.addImage(req, res);
    })
    this.router.get("/images", authMiddleware, (req: Request, res: Response) => {
      imageController.getAllImages(req, res);
    })
    this.router.put("/image/:id", authMiddleware,validateDto(CreateImageDto), (req: Request, res: Response) => {
      imageController.updateImage(req, res);
    })
    this.router.patch("/image/:id", authMiddleware, (req: Request, res: Response) => {
      imageController.deleteImage(req, res);
    })
    
    
    this.router.put("/reset-password", authMiddleware, (req: Request, res: Response) => {
      userController.resetPassword(req, res);
    })
    
    this.router.post("/logout", authMiddleware, (req: Request, res: Response) => {
      authController.logout(req, res);
    })
  }
}

export const userRoutes = new UserRoutes().router;