import {
  faCode,
  faMicrochip,
  faServer,
  faStar,
  faWindowRestore,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import SkillsLineSection from "../components/skills-line-section";
import SkillCard from "../components/skill-card";

import HtmlSVG from "../assets/skills/html.svg";
import CssSVG from "../assets/skills/css.svg";
import TypescriptSVG from "../assets/skills/typescript.svg";
import PythonSVG from "../assets/skills/python.svg";
import CsSVG from "../assets/skills/cs.svg";
import CSVG from "../assets/skills/c.svg";
import CppSVG from "../assets/skills/cpp.svg";
import JavaSVG from "../assets/skills/java.svg";
import KotlinSVG from "../assets/skills/kotlin.svg";

import ReactSVG from "../assets/skills/react.svg";
import TailwindSVG from "../assets/skills/tailwind.svg";
import ElectronSVG from "../assets/skills/electron.svg";
import ExpoSVG from "../assets/skills/expo.svg";
import JetpackComposeSVG from "../assets/skills/jetpack-compose.svg";

import NodeJsSVG from "../assets/skills/nodejs.svg";
import NestJsSVG from "../assets/skills/nestjs.svg";
import AspNetSVG from "../assets/skills/aspnet.svg";
import HonoSVG from "../assets/skills/hono.svg";
import DjangoSVG from "../assets/skills/django.svg";
import CloudflareSVG from "../assets/skills/cloudflare.svg";

import ArduinoSVG from "../assets/skills/arduino.svg";
import EspressifSVG from "../assets/skills/espressif.svg";
import MqttSVG from "../assets/skills/mqtt.svg";
import LvglSVG from "../assets/skills/lvgl.svg";

import GitSVG from "../assets/skills/git.svg";
import FigmaSVG from "../assets/skills/figma.svg";
import GraphqlSVG from "../assets/skills/graphql.svg";
import LinuxSVG from "../assets/skills/linux.svg";
import DockerSVG from "../assets/skills/docker.svg";
import KubernetesSVG from "../assets/skills/kubernetes.svg";
import ContainerlabSVG from "../assets/skills/containerlab.svg";

import { useContext } from "react";
import { NavigationContext } from "../context/navigation-context";
import SectionTitleH1 from "../components/section-title-h1";

export default function SkillsSection() {
  const { sectionRefs } = useContext(NavigationContext);

  const getRef = () => sectionRefs.SKILLS;
  return (
    <div
      className="flex flex-col flex-1 items-center px-[1.5rem] md:px-[2.5rem] lg:px-[6rem]"
      ref={getRef()}
    >
      <SectionTitleH1 icon={faStar} secondaryTitle="What i can do">
        My Skills
      </SectionTitleH1>

      <div className="flex flex-col w-full max-w-screen-sm">
        <div className="flex flex-col mt-[2rem]">
          <SkillsLineSection
            title="Languages"
            icon={faCode}
            left
            bottom
            endPosition="TOP_LEFT"
            index={0}
          >
            <SkillCard title="Html" image={HtmlSVG}></SkillCard>
            <SkillCard title="Css" image={CssSVG}></SkillCard>
            <SkillCard title="Typescript" image={TypescriptSVG}></SkillCard>
            <SkillCard title="Python" image={PythonSVG}></SkillCard>
            <SkillCard title="C#" image={CsSVG}></SkillCard>
            <SkillCard title="C" image={CSVG}></SkillCard>
            <SkillCard title="C++" image={CppSVG}></SkillCard>
            <SkillCard title="Kotlin" image={KotlinSVG}></SkillCard>
            <SkillCard title="Java" image={JavaSVG}></SkillCard>
          </SkillsLineSection>
          <SkillsLineSection
            title="Front-end"
            icon={faWindowRestore}
            right
            top
            bottom
            index={1}
          >
            <SkillCard title="React" image={ReactSVG}></SkillCard>
            <SkillCard title="Tailwind" image={TailwindSVG}></SkillCard>
            <SkillCard title="Electron" image={ElectronSVG}></SkillCard>
            <SkillCard title="Expo" image={ExpoSVG}></SkillCard>
            <SkillCard
              title="Jetpack Compose"
              image={JetpackComposeSVG}
            ></SkillCard>
          </SkillsLineSection>
          <SkillsLineSection
            title="Back-end"
            icon={faServer}
            left
            top
            bottom
            index={4}
          >
            <SkillCard title="Node JS" image={NodeJsSVG}></SkillCard>
            <SkillCard title="Nest JS" image={NestJsSVG}></SkillCard>
            <SkillCard title="Hono" image={HonoSVG}></SkillCard>
            <SkillCard title="ASP.NET" image={AspNetSVG}></SkillCard>
            <SkillCard title="Django" image={DjangoSVG}></SkillCard>
            <SkillCard title="Cloudflare" image={CloudflareSVG}></SkillCard>
          </SkillsLineSection>
          <SkillsLineSection
            title="Embedded & IOT"
            icon={faMicrochip}
            right
            top
            bottom
            index={5}
          >
            <SkillCard title="Arduino" image={ArduinoSVG}></SkillCard>
            <SkillCard title="Espressif" image={EspressifSVG}></SkillCard>
            <SkillCard title="MQTT" image={MqttSVG}></SkillCard>
            <SkillCard title="LVGL" image={LvglSVG}></SkillCard>
          </SkillsLineSection>
          <SkillsLineSection
            title="Other"
            icon={faWrench}
            left
            top
            endPosition="BOTTOM_LEFT"
            index={7}
          >
            <SkillCard title="Git" image={GitSVG}></SkillCard>
            <SkillCard title="Figma" image={FigmaSVG}></SkillCard>
            <SkillCard title="Linux" image={LinuxSVG}></SkillCard>
            <SkillCard title="Docker" image={DockerSVG}></SkillCard>
            <SkillCard title="Kubernetes" image={KubernetesSVG}></SkillCard>
            <SkillCard title="Containerlab" image={ContainerlabSVG}></SkillCard>
            <SkillCard title="Graphql" image={GraphqlSVG}></SkillCard>
          </SkillsLineSection>
        </div>
      </div>
    </div>
  );
}
