import { routing } from "@/i18n/routing";
import about from "@/messages/en/about.json";
import blog from "@/messages/en/blog.json";
import common from "@/messages/en/common.json";
import contact from "@/messages/en/contact.json";
import faq from "@/messages/en/faq.json";
import home from "@/messages/en/home.json";
import localIvano from "@/messages/en/localIvano.json";
import notFound from "@/messages/en/notFound.json";
import project from "@/messages/en/project.json";
import services from "@/messages/en/services.json";
import works from "@/messages/en/works.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: {
      common: typeof common;
      home: typeof home;
      about: typeof about;
      services: typeof services;
      contact: typeof contact;
      faq: typeof faq;
      notFound: typeof notFound;
      works: typeof works;
      project: typeof project;
      blog: typeof blog;
      localIvano: typeof localIvano;
    };
  }
}
