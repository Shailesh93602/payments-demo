import { format as formatDate } from "date-fns";

// "Member since March 2023": the month and year the account was created, in the viewer's time zone.
export const formatMemberSince = (createdAt: Date | string) =>
  `Member since ${formatDate(new Date(createdAt), "MMMM yyyy")}`;
