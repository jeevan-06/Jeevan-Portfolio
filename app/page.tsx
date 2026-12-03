import Scene from "@/components/layout/Scene";
import TunnelIntro from "@/components/sections/TunnelIntro";
import HomeHero from "@/components/sections/HomeHero";
import WorkSection from "@/components/sections/WorkSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import TechnicalSkillsSection from "@/components/sections/TechnicalSkillsSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import HackathonsWorkshopsSection from "@/components/sections/HackathonsWorkshopsSection";
import ConnectSection from "@/components/sections/ConnectSection";
import PortfolioFooter from "@/components/sections/PortfolioFooter";
import AmbientMusicPlayer from "@/components/ui/AmbientMusicPlayer";
import { SignalProvider } from "@/components/providers/SignalProvider";
import SignalCursor from "@/components/ui/SignalCursor";
import SignalHUD from "@/components/ui/SignalHUD";


/*
 * THE STACK.
 *
 * Every frame is a Scene: a runway that owns scroll distance, holding a
 * sticky full-screen stage. Scenes are painted in ascending order, so the
 * next one rises from the bottom of the viewport and COVERS the one before
 * it — the previous frame stays put behind it rather than scrolling away.
 * Native sticky does the work, so the movement is exactly scrubbable: stop
 * halfway and the incoming frame stays halfway across.
 *
 * `runway` is the extra scroll length a scene needs for its interior to play
 * (tunnel travel, chapters, the card arc, the decks, the drift wall). A scene
 * with no runway is a single held frame that the next one covers straight
 * away.
 *
 * Connect is last and deliberately NOT a Scene: it is taller than the
 * viewport and ends the page, so it rises over the Gallery and then scrolls
 * naturally into the footer.
 */
export default function Home() {
  return (
    <SignalProvider>
      <main>
        {/* keepOnMobile: these three fill one screen at any size, so they stay
            cinematic frames on phones too. The rest release into normal flow —
            their mobile layouts are tall and a fixed frame would clip them. */}
        <Scene order={1} runway={3} id="intro" keepOnMobile>
          <TunnelIntro />
        </Scene>

        <Scene order={2} runway={2} id="home" keepOnMobile>
          <HomeHero />
        </Scene>

        <Scene order={3} runway={5} id="work">
          <WorkSection />
        </Scene>

        <Scene order={4} runway={5} id="experience">
          <ExperienceSection />
        </Scene>
        <Scene order={5} runway={8} id="skills">
          <TechnicalSkillsSection />
        </Scene>

        <Scene order={6} runway={4} id="achievements">
          <AchievementsSection />
        </Scene>

        <CertificationsSection />

        <HackathonsWorkshopsSection />

        <ConnectSection />

        <PortfolioFooter />
      </main>
      <AmbientMusicPlayer />
      <SignalHUD />
      <SignalCursor />
    </SignalProvider>
  );
}
