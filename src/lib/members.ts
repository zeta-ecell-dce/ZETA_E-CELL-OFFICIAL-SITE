import { listMembers, type PublicMember } from "@/lib/members.functions";

export type Member = PublicMember;

export const TEAM_ROLES = [
  "President / Team Lead",
  "Vice President",
  "Operations",
  "Marketing",
  "Design & Branding",
  "Social Media",
  "Event Management",
  "Sponsorship & Outreach",
  "Technical & Website",
  "Documentation",
] as const;

export const TEAM_TARGET = 20;

export async function fetchMembers(): Promise<Member[]> {
  return await listMembers();
}
