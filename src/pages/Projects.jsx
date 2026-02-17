import { useMemo, useState } from "react";
import { cvData } from "../data/cvData";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
    const [q, setQ] = useState("");

    const filtered = useMemo(() => {
        const query = q.trim().toLowerCase();
        if (!query) return cvData.projects;

        return cvData.projects.filter((p) => {
            const blob = [
                p.title,
                p.subtitle,
                p.description,
                ...(p.tech || []),
            ].join(" ").toLowerCase();
            return blob.includes(query);
        });
    }, [q]);

    return (
        <section className="page">
            <div className="card">
                <h2>Projects</h2>
                <p className="muted">
                    A few selected projects showing my progress in Python, ML, CV, and system design.
                </p>

                <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search projects by title, tech, keywords..."
                />
            </div>

            <div className="grid3" style={{ marginTop: 12 }}>
                {filtered.map((p) => (
                    <ProjectCard key={p.title} project={p} />
                ))}
            </div>
        </section>
    );
}
