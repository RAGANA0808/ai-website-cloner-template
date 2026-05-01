import { BlogTeaser } from "@/components/BlogTeaser";
import { Cases } from "@/components/Cases";
import { Curriculum } from "@/components/Curriculum";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Flow } from "@/components/Flow";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Lectures } from "@/components/Lectures";
import { LogoTicker } from "@/components/LogoTicker";
import { NoteSection } from "@/components/NoteSection";
import { ServiceFlow } from "@/components/ServiceFlow";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { UseCases } from "@/components/UseCases";
import { Voices } from "@/components/Voices";
import { Whitepaper } from "@/components/Whitepaper";
import { XPosts } from "@/components/XPosts";
import { YouTubeSection } from "@/components/YouTubeSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoTicker />
        <Stats />
        <Services />
        <ServiceFlow />
        <Curriculum />
        <UseCases />
        <Whitepaper />
        <Lectures />
        <XPosts />
        <Cases />
        <NoteSection />
        <YouTubeSection />
        <Voices />
        <Flow />
        <BlogTeaser />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
