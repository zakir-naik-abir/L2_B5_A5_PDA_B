import { Router } from "express";
import { ParcelController } from "./parcel.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interface";

const router = Router();

// router.post('/create', ParcelController.createParcel)

router.post(
  '/create',
  checkAuth(Role.SENDER),
  // validateRequest(createParcelValidationSchema),
  ParcelController.createParcel
);

router.get('/my-parcels', checkAuth(Role.SENDER), ParcelController.getMyParcels);

router.get('/all-parcel', checkAuth(Role.ADMIN), ParcelController.getAllParcelsForAdmin)

router.patch('/cancel/:parcelId', checkAuth(Role.SENDER), ParcelController.cancelParcel);

router.patch('/confirm/:parcelId', checkAuth(Role.RECEIVER), ParcelController.cancelParcel);

router.patch('/update-status/:parcelId', checkAuth(Role.ADMIN, ),
//  validateRequest(parcelValidationSchema.updateStatusValidationSchema), 
ParcelController.updateParcelStatus)

export const ParcelRoutes = router;