import type { DemoKind } from "@/lib/types";
import ChatDemo, { type KB } from "./ChatDemo";
import WorkflowDemo from "./WorkflowDemo";
import UGCDemo from "./UGCDemo";
import ChannelDemo from "./ChannelDemo";
import EmailDemo from "./EmailDemo";
import BookDemo from "./BookDemo";
import ListingDemo from "./ListingDemo";
import ResponsiveDemo from "./ResponsiveDemo";
import { getDepartments } from "@/lib/content";

export function serviceKB(): KB {
  return getDepartments().flatMap((d) => d.services.map((s) => ({ name: s.name, summary: s.summary, href: `/services/${d.slug}/${s.slug}`, dept: d.shortName })));
}

export default function Demo({ kind, id }: { kind: DemoKind; id?: string }) {
  switch (kind) {
    case "chat": return <ChatDemo kb={serviceKB()} id={id} />;
    case "workflow": return <WorkflowDemo id={id} />;
    case "ugc": return <UGCDemo id={id} />;
    case "channel": return <ChannelDemo id={id} />;
    case "email": return <EmailDemo id={id} />;
    case "book": return <BookDemo id={id} />;
    case "listing": return <ListingDemo id={id} />;
    case "responsive": return <ResponsiveDemo id={id} />;
  }
}
