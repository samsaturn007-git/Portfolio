"use client";
import { useRef } from "react";
import { Coffee, Mail, MessageCircle, Plus, X } from "lucide-react";
import { profile } from "@/lib/portfolio";

export function SponsorSeats() {
  const dialog = useRef<HTMLDialogElement>(null);
  const email = "mailto:" + profile.email + "?subject=Portfolio%20sponsorship";
  const tile =
    "relative flex size-14 items-center justify-center rounded-2xl border border-border shadow-sm transition hover:-rotate-6 hover:scale-110";
  return (
    <div className="space-y-6 py-6">
      <p className="text-sm text-muted-foreground">
        Support the projects I build.
      </p>
      <div className="flex flex-wrap gap-3">
        {["-rotate-3", "rotate-2", "-rotate-2", "rotate-3"].map((tilt) => (
          <button
            key={tilt}
            title="Become a sponsor"
            aria-label="Become a sponsor"
            onClick={() => dialog.current?.showModal()}
            className={tile + " bg-muted " + tilt}
          >
            <Plus size={20} />
          </button>
        ))}
        <a
          href={email}
          title="Discuss sponsorship"
          aria-label="Discuss sponsorship"
          className={tile + " rotate-3 bg-muted"}
        >
          <Mail />
        </a>
        <a
          href={email}
          title="Connect over coffee"
          aria-label="Connect over coffee"
          className={tile + " -rotate-2 bg-amber-200 text-amber-900"}
        >
          <Coffee />
        </a>
        <a
          href={profile.linkedin}
          title="Chat on LinkedIn"
          aria-label="Chat on LinkedIn"
          className={tile + " rotate-2 bg-zinc-900 text-white"}
        >
          <MessageCircle />
        </a>
      </div>
      <dialog
        ref={dialog}
        className="fixed inset-0 m-auto w-[min(92vw,26rem)] rounded-2xl border border-border bg-background p-6 text-foreground shadow-xl backdrop:bg-black/50"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="flex items-center justify-between">
          <h2 className="instrument text-3xl italic">Take a seat</h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
        </div>
        <p className="my-5 text-muted-foreground">
          Get in touch with Samuel about sponsoring a project.
        </p>
        <a
          href={email}
          className="block rounded-lg bg-foreground p-3 text-center text-background"
        >
          Email Samuel
        </a>
      </dialog>
    </div>
  );
}
