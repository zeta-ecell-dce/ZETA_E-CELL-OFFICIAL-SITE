import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchMembers, TEAM_TARGET } from "@/lib/members";
import { SectionHeading } from "./SectionHeading";
import { MemberCard } from "./MemberCard";

export function TeamWall() {
  const queryClient = useQueryClient();
  const { data: members = [], isLoading } = useQuery({
    queryKey: ["members"],
    queryFn: fetchMembers,
  });

  useEffect(() => {
    const channel = supabase
      .channel("members-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "members" },
        () => queryClient.invalidateQueries({ queryKey: ["members"] }),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const count = members.length;

  return (
    <section id="team" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Team Zeta" title="The 20 Building It.">
          <p className="mx-auto max-w-xl">
            A live wall. Every member adds themselves. Every card is real.
          </p>
        </SectionHeading>

        <div className="mt-8 flex justify-center">
          <div className="hairline inline-flex items-center gap-3 rounded-full bg-black/40 px-5 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-zeta-blue shadow-[0_0_10px_rgba(32,98,255,0.9)]" />
            <span className="font-display text-xs tracking-[0.2em] text-silver">
              <span className="text-white">{count}</span>
              <span className="text-smoke"> / {TEAM_TARGET} MEMBERS ONBOARDED</span>
            </span>
          </div>
        </div>

        <div className="mt-12">
          {isLoading ? (
            <p className="text-center text-smoke">Loading the wall…</p>
          ) : count === 0 ? (
            <div className="glass-panel mx-auto max-w-xl rounded-lg p-10 text-center">
              <p className="font-display text-xl text-white">
                Be the first to join Team Zeta.
              </p>
              <p className="mt-2 text-sm text-smoke">
                The wall is empty. Claim your slot below.
              </p>
              <a
                href="#join"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-zeta-blue px-5 py-2.5 font-display text-xs tracking-[0.2em] text-white hover:shadow-[0_0_25px_rgba(32,98,255,0.55)]"
              >
                CLAIM YOUR SLOT <ArrowDown size={14} />
              </a>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {members.map((m, i) => (
                <MemberCard key={m.id} member={m} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
