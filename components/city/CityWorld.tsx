"use client";

import { useCallback } from "react";
import { useJourneyStore } from "@/hooks/useJourneyStore";
import type { JourneyStopId } from "@/lib/cityData";
import { SkyDome } from "./environment/SkyDome";
import { RoadNetwork } from "./environment/RoadNetwork";
import { StreetProps } from "./environment/StreetProps";
import { SpawnPlaza } from "./buildings/SpawnPlaza";
import { EducationHall } from "./buildings/EducationHall";
import { ExperienceOffice } from "./buildings/ExperienceOffice";
import { NetworkHub } from "./buildings/NetworkHub";
import { SecurityGateway } from "./buildings/SecurityGateway";
import { ProjectDistrict } from "./buildings/ProjectDistrict";
import { ResearchDome } from "./buildings/ResearchDome";
import { ContactSkydeck } from "./buildings/ContactSkydeck";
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
      <fog attach="fog" args={["#182142", 62, 185]} />

      {/* Warm + cool balanced twilight city lighting */}
      <hemisphereLight args={["#93c5fd", "#1e293b", 1.05]} />
      <directionalLight
        position={[45, 76, 52]}
        intensity={1.65}
        color="#e2e8f0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={5}
        shadow-camera-far={230}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-40, 38, -50]}
        intensity={0.65}
        color="#a78bfa"
      />

      {/* Warm plaza & key district accent point lights */}
      <pointLight position={[0, 5.5, 24.5]} intensity={18} distance={30} color="#38bdf8" />
      <pointLight position={[0, 5, 35]} intensity={14} distance={24} color="#fbbf24" />
      <pointLight position={[-16, 5, 29]} intensity={11} distance={20} color="#fbbf24" />
      <pointLight position={[16, 5, 29]} intensity={11} distance={20} color="#34d399" />
      <pointLight position={[-42, 6, -2]} intensity={12} distance={24} color="#38bdf8" />
      <pointLight position={[-14, 6, -2]} intensity={12} distance={22} color="#f59e0b" />
      <pointLight position={[18, 7, -60]} intensity={14} distance={26} color="#a78bfa" />
      <pointLight position={[0, 7, -76]} intensity={16} distance={28} color="#fbbf24" />

      <SkyDome />
      <RoadNetwork />
      <StreetProps />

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
      <ProjectInteriorStage projectId={activeProjectId} />

      <SudhanvaCharacter />
      <JourneyManager />
      <CameraRig />
    </>
  );
}
