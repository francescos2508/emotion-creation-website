import { useTranslation } from "react-i18next";

import siteConfigEN from "../config/siteConfig";
import siteConfigIT from "../config/it";
import siteConfigES from "../config/es";

const configs = {
    en: siteConfigEN,
    es: siteConfigES,
    it: siteConfigIT,
}

export default function useSiteConfig() {
    const { i18n } = useTranslation();
    const lng = i18n.language;
    return configs.en;
    return configs[lng] || configs.en;
}