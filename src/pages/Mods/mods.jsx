// A real URL for every mod, built only from the existing data files.
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { setTag } from "../../seo";
import catalog from "./catalog";
import "./mods.css";


export function ModLinks({ category }) {
  const [, label, items] = catalog[category];
  return (
    <section className="mod-page">
      <h2>{label}: details and installation notes</h2>
      <ul>
        {items.map((m) => (
          <li key={m.id}>
            <Link to={`/mods/${category}/${m.id}`}>{m.title}</Link>
            <p>{m.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function List({ title, items, ordered }) {
  if (!items?.length) return null;
  const Tag = ordered ? "ol" : "ul";
  return (
    <>
      <h2>{title}</h2>
      <Tag>{items.map((x) => <li key={x}>{x}</li>)}</Tag>
    </>
  );
}

export function ModPage() {
  const { category, id } = useParams();
  const [back, label, items] = catalog[category] ?? [];
  const mod = items?.find((m) => String(m.id) === id);

  useEffect(() => {
    document.title = mod ? `${mod.title} for NBA 2K14 | 2K14MODS` : "Page Not Found | 2K14MODS";
    setTag("meta", "name", "description", "content", mod?.description ?? "Mod not found.");
    setTag("meta", "name", "robots", "content", mod ? "index, follow" : "noindex");
  }, [mod]);

  if (!mod) {
    return (
      <main className="mod-page">
        <h1>Mod not found</h1>
        <Link to="/categories">Browse categories</Link>
      </main>
    );
  }

  const facts = [
    ["Version", mod.version], ["Listed", mod.date], ["File format", mod.fileFormat],
    ["Uploader", mod.author], ["Credits", [mod.credits, mod.creditsTwo].filter(Boolean).join(", ")],
  ].filter(([, value]) => value);

  return (
    <main className="mod-page">
      <Link to={back}>Back to {label}</Link>
      <h1>{mod.title}</h1>
      <p>{mod.descriptionModal ?? mod.description}</p>
      <dl>
        {facts.map(([term, value]) => (
          <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {(mod.slides ?? [mod.image]).filter((s) => typeof s === "string").map((src, i) => (
        <img key={src + i} src={src} alt={`${mod.title} preview ${i + 1}`} loading="lazy" />
      ))}
      <List title="Included" items={mod.inclusion ?? mod.features} />
      <List title="Requirements" items={mod.requirements} />
      <List title="Installation" items={mod.installation} ordered />
      <List title="Notes" items={mod.importantNotes} />
      <h2>Download</h2>
      {mod.downloadUrl?.map((file) => (
        <p key={file.url}>
          <a href={file.url} target="_blank" rel="noopener noreferrer">{file.name}</a>
        </p>
      ))}
    </main>
  );
}
