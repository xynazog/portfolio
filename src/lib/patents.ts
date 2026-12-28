/**
 * Single source of truth for the Patents section on the home page.
 */

export interface Patent {
  title: string;
  number: string;
  href: string;
}

export const issuedPatents: Patent[] = [
  {
    title: "Generation of queries for execution at a separate system",
    number: "US11899670B1",
    href: "https://patents.google.com/patent/US11899670B1",
  },
  {
    title: "Generation of queries using non-textual input",
    number: "US12298981B1",
    href: "https://patents.google.com/patent/US12298981B1",
  },
  {
    title: "Enhanced SNMP connector",
    number: "US12362985B1",
    href: "https://patents.google.com/patent/US12362985B1",
  },
  {
    title: "Techniques for metric and logs visualization",
    number: "US12769600B2",
    href: "https://patents.google.com/patent/US12769600B2",
  },
];

export const pendingPatents: Patent[] = [
  {
    title: "Updating mappings in an authoritative database",
    number: "US20250310174A1",
    href: "https://patents.google.com/patent/US20250310174A1",
  },
  {
    title: "Techniques for observability metric visualization",
    number: "US20260135785A1",
    href: "https://patents.google.com/patent/US20260135785A1",
  },
];
