import { validationResult } from "express-validator";
import siteContent from "../data/siteContent.js";
import {
  saveIndividualSubmission,
  saveCompanySubmission,
  saveGroveSubmission
} from "../services/formService.js";

const buildViewModel = (pageKey) => {
  const base = {
    menu: siteContent.navigation,
    footer: siteContent.footer,
    contacts: siteContent.contacts,
    socialLinks: siteContent.socialLinks,
    seo: siteContent.seo[pageKey] || siteContent.seo.default,
    stats: siteContent.statistics,
    cities: siteContent.cities,
    formats: siteContent.formats,
    tariffs: siteContent.tariffs
  };

  switch (pageKey) {
    case "home":
      return {
        ...base,
        hero: siteContent.hero,
        pledge: siteContent.pledge,
        rituals: siteContent.rituals,
        companyBlock: siteContent.companyBlock,
        stories: siteContent.stories.slice(0, 6),
        videos: siteContent.videos,
        steps: siteContent.steps,
        trust: siteContent.trust,
        layout: "main",
        title: siteContent.seo.home.title
      };
    case "companies":
      return {
        ...base,
        companyOverview: siteContent.companyOverview,
        companyBlock: siteContent.companyBlock,
        stories: siteContent.stories.filter((story) => story.type === "corporate"),
        faqs: siteContent.faqs,
        layout: "main",
        title: siteContent.seo.companies.title
      };
    case "stories":
      return {
        ...base,
        stories: siteContent.stories,
        filters: siteContent.storyFilters,
        layout: "main",
        title: siteContent.seo.stories.title
      };
    case "grove":
      return {
        ...base,
        grove: siteContent.grove,
        groveStories: siteContent.stories.filter((story) => story.type === "grove"),
        layout: "main",
        title: siteContent.seo.grove.title
      };
    case "contacts":
      return {
        ...base,
        offices: siteContent.offices,
        layout: "main",
        title: siteContent.seo.contacts.title
      };
    default:
      return base;
  }
};

export const getHomePage = (req, res) => {
  res.render("pages/home", buildViewModel("home"));
};

export const getCompaniesPage = (req, res) => {
  res.render("pages/companies", buildViewModel("companies"));
};

export const getStoriesPage = (req, res) => {
  res.render("pages/stories", buildViewModel("stories"));
};

export const getGrovePage = (req, res) => {
  res.render("pages/grove", buildViewModel("grove"));
};

export const getContactsPage = (req, res) => {
  res.render("pages/contacts", buildViewModel("contacts"));
};

export const handleIndividualForm = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    await saveIndividualSubmission(req.body);
    return res.json({ success: true, message: "Заявка отправлена. Мы свяжемся с вами в ближайшее время." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Ошибка сохранения заявки." });
  }
};

export const handleCompanyForm = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    await saveCompanySubmission(req.body);
    return res.json({ success: true, message: "Заявка компании получена. Мы скоро свяжемся." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Ошибка сохранения заявки." });
  }
};

export const handleGroveForm = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    await saveGroveSubmission(req.body);
    return res.json({ success: true, message: "Спасибо! Мы свяжемся с вашей семьёй для посадки в Роще славы." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Ошибка сохранения заявки." });
  }
};

