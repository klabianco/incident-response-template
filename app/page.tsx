import Analysis from "./components/Analysis";
import ArchivedBanner from "./components/ArchivedBanner";
import Banner from "./components/Banner";
import CallTiles from "./components/CallTiles";
import CommunityObservations from "./components/CommunityObservations";
import Countdown from "./components/Countdown";
import FaqSection from "./components/FaqSection";
import LiveFeed from "./components/LiveFeed";
import LiveUpdates from "./components/LiveUpdates";
import NearbyFacilities from "./components/NearbyFacilities";
import LanguageMenu from "./components/LanguageMenu";
import People from "./components/People";
import LiveVideo from "./components/LiveVideo";
import QuickNav from "./components/QuickNav";
import ReturnPrediction from "./components/ReturnPrediction";
import ShareBar from "./components/ShareBar";
import Shelters from "./components/Shelters";
import SiteMap from "./components/SiteMap";
import StatusSection from "./components/StatusSection";
import ZoneSection from "./components/ZoneSection";
import { INCIDENT, SITE } from "./data";

export default function Page() {
  return (
    <div className="wrap">
      <ArchivedBanner />

      <Banner />

      <QuickNav />

      <ShareBar />

      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1>
            {INCIDENT.title}
            <span className="pill" style={{ background: "#4a5160" }}>RESOLVED</span>
          </h1>
          <div className="ts">
            {INCIDENT.facility}, {INCIDENT.street}
          </div>
        </div>
        <div style={{ flexShrink: 0 }}>
          <LanguageMenu />
        </div>
      </header>

      <div id="countdown" />
      <Countdown />

      <div id="map" />
      <SiteMap />

      <ReturnPrediction />

      <LiveUpdates />

      <CommunityObservations />

      <Analysis />

      <div id="live-video" />
      <LiveVideo />

      <div id="shelters" />
      <Shelters />

      <StatusSection />

      <CallTiles />

      <div id="news" />
      <LiveFeed />

      <NearbyFacilities />

      <People />

      <ZoneSection />

      <FaqSection />

      <footer>
        Built from public reporting ·{" "}
        <a href={SITE.url}>{SITE.url.replace(/^https?:\/\//, "")}</a>
      </footer>
    </div>
  );
}
