import { contactPageContent } from "@/content/pages/contact.content";
import type { ContactPageModel } from "@atlasfront/core/features/contact/types/contact.types";

export function getContactPageContent(): ContactPageModel {
  return contactPageContent;
}
