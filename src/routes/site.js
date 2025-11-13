import express from "express";
import { body } from "express-validator";
import {
  getHomePage,
  getCompaniesPage,
  getStoriesPage,
  getGrovePage,
  getContactsPage,
  handleIndividualForm,
  handleCompanyForm,
  handleGroveForm
} from "../controllers/siteController.js";

const router = express.Router();

router.get("/", getHomePage);
router.get("/dla-kompaniy", getCompaniesPage);
router.get("/istorii", getStoriesPage);
router.get("/rosha-slavy", getGrovePage);
router.get("/kontakty", getContactsPage);

router.post(
  "/form/individual",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Укажите ваше имя"),
    body("phone").trim().isLength({ min: 10 }).withMessage("Телефон обязателен"),
    body("email").trim().isEmail().withMessage("Укажите корректный email"),
    body("city").trim().notEmpty().withMessage("Выберите город"),
    body("format").trim().notEmpty().withMessage("Выберите формат участия"),
    body("seedlings").isInt({ min: 1 }).withMessage("Минимум один саженец"),
    body("totalAmount").isNumeric().withMessage("Ошибка калькулятора")
  ],
  handleIndividualForm
);

router.post(
  "/form/company",
  [
    body("company").trim().isLength({ min: 2 }).withMessage("Название компании обязательно"),
    body("contact").trim().isLength({ min: 2 }).withMessage("Контактное лицо обязательно"),
    body("phone").trim().isLength({ min: 10 }).withMessage("Телефон обязателен"),
    body("email").trim().isEmail().withMessage("Укажите корректный email"),
    body("tariff").trim().notEmpty().withMessage("Выберите тариф")
  ],
  handleCompanyForm
);

router.post(
  "/form/grove",
  [
    body("familyName").trim().isLength({ min: 2 }).withMessage("Укажите фамилию или имя семьи"),
    body("contact").trim().isLength({ min: 2 }).withMessage("Укажите контактное лицо"),
    body("phone").trim().isLength({ min: 10 }).withMessage("Телефон обязателен"),
    body("email").trim().isEmail().withMessage("Укажите корректный email"),
    body("story").trim().isLength({ min: 10 }).withMessage("Расскажите короткую историю")
  ],
  handleGroveForm
);

export default router;

