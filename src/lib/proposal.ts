/**
 * Proposal mode (the default): the site is a draft shown to the restaurant.
 * Search engines are asked not to index it, robots.txt disallows everything,
 * the sitemap is empty and the footer says it is not the official website.
 *
 * At launch, build with NEXT_PUBLIC_PROPOSAL=off to turn all of that off.
 */
export const isProposal = process.env.NEXT_PUBLIC_PROPOSAL !== "off";
