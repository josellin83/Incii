import { useState } from "react";

import SectionContainer from "../components/layout/SectionContainer";
import ParallaxLayer from "../components/layout/ParallaxLayer";
import SceneWrapper from "../components/layout/SceneWrapper.jsx";

import { useKeyboardNavigation } from "../hooks/useKeyboardNavigation";
import { useInertiaScroll } from "../hooks/useInertiaScroll";
import { useScrollDirection } from "../hooks/useScrollDirection";

import TiltText3D from "../components/ui/TiltText3D";
import BrandHUD from "../components/ui/BrandHUD";

export default function Home() {
  const [current, setCurrent] = useState(0);
  const direction = useScrollDirection(current); // (ready for later use)

  const sections = [
    {
      content: (
        <SectionContainer>
          <ParallaxLayer depth={15}>
            <TiltText3D text="INCII" depth={20} />
            <TiltText3D
              text="Ingeniería Confiable en Automatización"
              depth={10}
              delay={0.3}
              as="h2"
            />
          </ParallaxLayer>
        </SectionContainer>
      ),
      direction: "vertical",
    },
    {
      content: (
        <SectionContainer>
          <ParallaxLayer depth={30}>
            <h1>Section Two</h1>
          </ParallaxLayer>
        </SectionContainer>
      ),
      direction: "horizontal",
    },
    {
      content: (
        <SectionContainer>
          <ParallaxLayer depth={45}>
            <h1>Section Three</h1>
          </ParallaxLayer>
        </SectionContainer>
      ),
      direction: "vertical",
    },
  ];

  useKeyboardNavigation(current, setCurrent, sections.length);
  useInertiaScroll(current, setCurrent, sections.length);

  return (
    <>
      <BrandHUD logo="/logo-incii.svg" />

      <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        {sections.map((section, index) => (
          <SceneWrapper
            key={index}
            index={index}
            current={current}
            direction={section.direction}
          >
            {section.content}
          </SceneWrapper>
        ))}
      </div>
    </>
  );
}
