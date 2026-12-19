
import { Router } from "express";
import {
    testController,
    registerUser, 
    loginUser
} from "../controllers/user.controller.js";

const router = Router();

router.get("/test", testController);
router.post("/register", registerUser);
router.post("/login",loginUser);

export default router;




// import { Router } from "express";

// const router = Router();

// // Temporary test route
// router.get("/test", (req, res) => {
//     res.send("User routes are working!");
// });

// export default router;
