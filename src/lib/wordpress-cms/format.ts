const TZ = "Asia/Kathmandu";

/** WordPress `*Gmt` fields come without a timezone suffix. */
export function gmtToDate(gmt: string) {
  return new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(gmt) ? gmt : `${gmt}Z`);
}

const dateFmt = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: TZ,
});

const longDateFmt = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: TZ,
});

export const formatDate = (gmt: string) => dateFmt.format(gmtToDate(gmt));
export const formatLongDate = (gmt: string) => longDateFmt.format(gmtToDate(gmt));

export function stripHtml(html?: string | null) {
  return (html || "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&#039;/g, "'")
    .replace(/&hellip;|\[&hellip;\]/g, "…")
    .trim();
}
