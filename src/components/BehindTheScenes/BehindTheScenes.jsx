import "./BehindTheScenes.css";

import bakingCare from "../../assets/images/behind-scenes/baking-care.jpg";
import artisticDecoration from "../../assets/images/behind-scenes/artistic-decoration.jpg";
import safePackaging from "../../assets/images/behind-scenes/safe-packaging.jpg";

const scenes = [
  {
    id: 1,
    title: "Baking with Care",
    image: bakingCare,
  },
  {
    id: 2,
    title: "Artistic Decoration",
    image: artisticDecoration,
  },
  {
    id: 3,
    title: "Safe Packaging",
    image: safePackaging,
  },
];

function BehindTheScenes() {
  return (
    <section className="behind-scenes">
      <div className="section-header">
        <h2>Behind the Scenes</h2>

        <p>
          Made in a clean and hygienic kitchen with premium ingredients.
          Our bakers pour their passion into every single creation.
        </p>
      </div>

      <div className="scenes-grid">
        {scenes.map((scene) => (
          <div className="scene-card" key={scene.id}>
            <div className="scene-image">
              <img src={scene.image} alt={scene.title} />
            </div>

            <h3>{scene.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BehindTheScenes;