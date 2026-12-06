"use client";

import { useCallback } from "react";
import { CITY_THEME } from "@/lib/cityTheme";
import { useJourneyStore } from "@/hooks/useJourneyStore";
import type { JourneyStopId } from "@/lib/cityData";
import { SkyDome } from "./environment/SkyDome";
import { DayNightLighting } from "./environment/DayNightLighting";
import { WorldLandscape } from "./environment/WorldLandscape";
import { RoadNetwork } from "./environment/RoadNetwork";
import { CityParks } from "./environment/CityParks";
import { StreetProps } from "./environment/StreetProps";
import { TrafficSystem } from "./environment/TrafficSystem";
import { AerialTraffic } from "./environment/AerialTraffic";
import { DroidFleet } from "./environment/DroidFleet";
import { NpcCrowd } from "./environment/NpcCrowd";
import { SpawnPlaza } from "./buildings/SpawnPlaza";
import { EducationHall } from "./buildings/EducationHall";
import { ExperienceOffice } from "./buildings/ExperienceOffice";
import { NetworkHub } from "./buildings/NetworkHub";
import { SecurityGateway } from "./buildings/SecurityGateway";
import { ProjectDistrict } from "./buildings/ProjectDistrict";
import { ResearchDome } from "./buildings/ResearchDome";
import { ContactSkydeck } from "./buildings/ContactSkydeck";
import { DowntownSkyline } from "./buildings/DowntownSkyline";
import { WaterfrontAndSpaceports } from "./buildings/WaterfrontAndSpaceports";
import { GalacticMarket } from "./buildings/GalacticMarket";
import { ProjectInteriorStage } from "./buildings/ProjectInteriorStage";
import { SudhanvaCharacter } from "./SudhanvaCharacter";
import { JourneyManager } from "./JourneyManager";
import { CameraRig } from "./CameraRig";

export function CityWorld() {
  const activeProjectId = useJourneyStore((s) => s.activeProjectId);
  const jumpToStop = useJourneyStore((s) => s.jumpToStop);
  const openProjectShowcase = useJourneyStore((s) => s.openProjectShowcase);

  const handleSelectStop = useCallback(
    (stopId: JourneyStopId) => {
      jumpToStop(stopId, true);
    },
    [jumpToStop]
  );

  const handleSelectProject = useCallback(
    (projectId: string) => {
      openProjectShowcase(projectId, true);
    },
    [openProjectShowcase]
  );

  return (
    <>
      {/* Dynamic Automatic & Manual Day / Sunset / Night Cycle Lighting & Fog */}
      <DayNightLighting />

      {/* Strategic Plaza & District Accent Pool Lights */}
      <pointLight position={[0, 6.5, 44]} intensity={22} distance={38} color={CITY_THEME.accents.cyan} />
      <pointLight position={[0, 5.5, 62]} intensity={16} distance={28} color={CITY_THEME.accents.rosePink} />
      <pointLight position={[-28, 6, 56]} intensity={14} distance={26} color={CITY_THEME.accents.coralAmber} />
      <pointLight position={[28, 6, 56]} intensity={14} distance={26} color={CITY_THEME.accents.emerald} />
      <pointLight position={[-76, 7, -2]} intensity={16} distance={32} color={CITY_THEME.accents.cyan} />
      <pointLight position={[-22, 7, -2]} intensity={16} distance={30} color={CITY_THEME.accents.rosePink} />
      <pointLight position={[32, 8, -104]} intensity={18} distance={32} color={CITY_THEME.accents.violet} />
      <pointLight position={[0, 8, -122]} intensity={20} distance={34} color={CITY_THEME.accents.rosePink} />

      <SkyDome />
      <WorldLandscape />
      <RoadNetwork />
      <CityParks />
      <StreetProps />
      <TrafficSystem />
      <AerialTraffic />
      <DroidFleet />
      <NpcCrowd />

      <SpawnPlaza onSelectStop={handleSelectStop} />
      <EducationHall onSelectStop={handleSelectStop} />
      <ExperienceOffice onSelectStop={handleSelectStop} />
      <NetworkHub onSelectStop={handleSelectStop} />
      <SecurityGateway onSelectStop={handleSelectStop} />
      <ProjectDistrict
        activeProjectId={activeProjectId}
        onSelectProject={handleSelectProject}
      />
      <ResearchDome onSelectStop={handleSelectStop} />
      <ContactSkydeck onSelectStop={handleSelectStop} />
      <DowntownSkyline />
      <WaterfrontAndSpaceports />
      <GalacticMarket />
      <ProjectInteriorStage projectId={activeProjectId} />

      <SudhanvaCharacter />
      <JourneyManager />
      <CameraRig />
    </>
  );
}
