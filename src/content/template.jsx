// HOW TO ADD AN ARTICLE
// 1. Copy this file to content/articles/short-name-with-dashes.jsx
//    (the file name becomes the address, do not change it later)
// 2. Put photos in content/photos (WebP, about 1000 px wide)
// 3. Fill in meta and the text, commit. Lists and the sitemap update themselves.
import { Section, Photos, Note, Tester } from "../../components/Articles/blocks";
// import photo from "../photos/short-name-1.webp";

export const meta = {
  title: "Heading of the article",
  seoTitle: "Title shown in Google, up to about 60 characters",
  description: "Text shown in Google, up to about 155 characters.",
  type: "repair", // "repair", "diagnostics" or "article"
  platforms: ["playstation"], // "playstation", "xbox", "nintendo", "steam-deck"
  appliesTo: ["DualSense (PS5)"],
  date: "2027-01-01",
  // Optional, delete what you do not need:
  difficulty: "Moderate", // "Easy", "Moderate" or "Advanced"
  tools: ["Screwdriver"],
  parts: ["Part name"],
  warning: "Important safety note.",
  // updated: "2027-02-01",
  // pinned: true,
};

export default function Article() {
  return (
    <>
      <p>Short introduction.</p>

      <Section title="Problem">
        <ul>
          <li>Symptom</li>
        </ul>
      </Section>

      <Section title="Repair steps">
        <Note>Careful here.</Note>
        <ol>
          <li>Step</li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>
          Check it in the <Tester />.
        </p>
      </Section>

      {/* <Photos items={[[photo, "What the photo shows"]]} /> */}
    </>
  );
}
