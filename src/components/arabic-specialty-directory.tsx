import { ArabicSpecialtySsrDocument } from "@/components/arabic-specialty-ssr";
import type { CatalogQuery } from "@/lib/catalog";
import type { ArabicSpecialtyDirectoryData } from "@/lib/i18n/ar-specialty-directory";

/**
 * Arabic specialty hub HTML is a synchronous server document, matching the
 * Radiation Oncology editorial route shape for every other India specialty.
 */
export function ArabicSpecialtyDirectory({
  data,
}: {
  data: ArabicSpecialtyDirectoryData;
  query?: CatalogQuery;
}) {
  return <ArabicSpecialtySsrDocument data={data} />;
}
