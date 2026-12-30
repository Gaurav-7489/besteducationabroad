import CampusScene from "@/components/findout/CampusScene";
import Counsel from "@/components/findout/Counsel";
import HubTools from "@/components/findout/HubTools";
import Opened from "@/components/findout/Opened";
import StartButton from "@/components/findout/StartButton";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out", "Find Out: universities, courses, eligibility and costs", "Find the right university, explore study destinations, check your eligibility and plan your education abroad, all in one place.", "/images/find-out-campus.webp");

export default function FindOut() {
  return (
    <>
      <Opened event="Find Out opened" />
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"])} />
      <section className="relative overflow-hidden">
        <div className="container-x grid grid-cols-1 items-center gap-x-4 lg:min-h-[min(760px,calc(100dvh-84px))] lg:grid-cols-12">
          <div className="relative z-20 pt-10 lg:col-span-5 lg:py-14">
            <p className="text-sm font-semibold tracking-[0.14em] text-muted">DISCOVER YOUR POSSIBILITIES</p>
            <h1 className="mt-4 text-[4.4rem] font-bold leading-[0.88] sm:text-8xl xl:text-[7.5rem]">Find Out.</h1>
            <p className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">Your future. Your choice.</p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">Discover the right university, explore your study destinations, understand your eligibility and plan your education abroad — all in one place.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <StartButton />
              <Button href="/find-out/universities" variant="outline" size="lg">Find my university</Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <CampusScene className="mx-auto h-[86vw] max-h-[480px] w-full lg:-mr-[6vw] lg:h-[min(660px,78dvh)] lg:max-h-none lg:w-[calc(100%+6vw)]" />
          </div>
        </div>
      </section>

      <section id="tools" className="container-x scroll-mt-28 pb-20 pt-16 md:pb-28 md:pt-20">
        <h2 className="mb-10 max-w-3xl text-balance text-4xl font-bold leading-none sm:text-6xl">What would you like to find out?</h2>
        <HubTools />
      </section>

      <section className="bg-ink pb-28 pt-16 text-paper md:pt-20">
        <div className="container-x flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="max-w-2xl text-4xl font-bold leading-none sm:text-5xl">Rather ask a person?</h2>
            <p className="mt-4 max-w-lg text-lg text-paper/75">Tell BEA where you are now. You see the message before anything is sent.</p>
          </div>
          <Counsel label="Talk to a Finland education expert" variant="sun" topic="University and programme selection" ask="I'd like to talk to a Finland education expert." about={{ counsellor: undefined }} />
        </div>
      </section>
    </>
  );
}
