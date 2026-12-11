import { Router } from "express";
import { setCustomClaims } from "../controllers/adminController";
import authenticate from "../middleware/authenticate";
//import isAuthorized from "../middleware/authorize"

const router: Router = Router();

/**
 * Only admins can assign roles.
 */
router.post(
    "/setCustomClaims",
    authenticate,
    setCustomClaims,
);

export default router;
