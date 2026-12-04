// "verify" is the public credential link. An empty value hides the Verify button.
// "badge" is the file name, without extension, of the badge image in public/images/certifications/.
// The badge shows only when that file exists (.png, .webp, .jpg or .svg).
export const certifications = [
  {
    name: "AWS Certified Data Engineer – Associate",
    issuer: "Amazon Web Services",
    badge: "aws-certified-data-engineer-associate",
    verify: "https://www.credly.com/badges/8362d436-804d-460b-9fa6-3153c757f996/public_url",
  },
  {
    name: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    badge: "databricks-data-engineer-associate",
    verify: "https://credentials.databricks.com/4631359d-2632-4df4-8073-6cb0b5364e3f#acc.7hrC0fK4",
  },
  {
    name: "Microsoft Certified: Fabric Data Engineer Associate (DP-700)",
    issuer: "Microsoft",
    badge: "microsoft-certified-associate-badge",
    verify:
      "https://learn.microsoft.com/api/credentials/share/en-gb/HimanshuChyelike-5162/802A5D660CB12E59?sharingId=39ACFA10B6B55253",
  },
  {
    name: "Microsoft Certified: Azure Databricks Data Engineer Associate (DP-750)",
    issuer: "Microsoft",
    badge: "microsoft-certified-associate-badge",
    verify:
      "https://learn.microsoft.com/api/credentials/share/en-gb/HimanshuChyelike-5162/A3523015DBE2A950?sharingId=39ACFA10B6B55253",
  },
  {
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "The Linux Foundation",
    badge: "cka-certified-kubernetes-administrator",
    verify: "https://www.credly.com/badges/c0f8dd10-f336-41a5-9a32-8a75f6235f59/public_url",
  },
];

// Skill assessments, shown under the certifications. An empty list hides the section.
export const assessments = [
  { name: "SQL (Advanced)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/c98e2a391206" },
  { name: "SQL (Intermediate)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/a199784e2028" },
  { name: "SQL (Basic)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/b51c4b288f09" },
  { name: "Problem Solving (Intermediate)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/1c6f0930aa64" },
  { name: "Problem Solving (Basic)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/46c21954f397" },
  { name: "REST API (Intermediate)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/74010134099a" },
  { name: "Python (Basic)", issuer: "HackerRank", verify: "https://www.hackerrank.com/certificates/91b14e359692" },
];
