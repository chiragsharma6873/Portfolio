
import FallingText from "./FallingText";

const skillsText = `
  HTML5 CSS3 JavaScript ReactJSTailwind CSS 
  Bootstrap DaisyUI GSAP Framer Motion
  Git GitHub Vite MongoDB MySQL API Integration
  Responsive Design Mobile First Accessibility
  Performance Optimization State Management
  Clean Code Debugging DevTools
`;

export default function Skills() {
  return (
    <section className="x-sec" id="skills">
      <div className="x-wrap">

        <div className="x-sec__head">
          <div className="reveal">
            <p className="x-mono">MY TOOLKIT</p>

            <h2 className="x-h2">
              Tools of the <span className="x-lime">trade.</span>
            </h2>
          </div>
        </div>

        <div
          style={{
            height: "500px",
            width: "100%",
            position: "relative",
            marginTop: "30px",
          }}
        >
          <FallingText
            text={skillsText}
            highlightWords={[
              "React",
              "JavaScript",
              "HTML5",
              "CSS3",
              "Tailwind",
              "GSAP",
              "MongoDB",
            ]}
            trigger="hover"
            fontSize="2rem"
            gravity={1}
            restoreDelay={2}
            variant="text"
            split="words"
            order="random"
            bounciness={0.2}
            scatter={0.5}
            stagger={0.03}
            cursorPush={0.5}
            mouseConstraintStiffness={0.2}
            accentColor="#c5ff4a"
            draggable
            wireframes={false}
          />
        </div>

      </div>
    </section>
  );
}
