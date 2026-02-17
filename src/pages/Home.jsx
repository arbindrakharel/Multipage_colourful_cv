import { Link } from "react-router-dom";
import { cvData } from "../data/cvData";

export default function Home() {
    return (
        <section className="page">
            {/* HERO BANNER */}
            <div className="heroBanner">
                <div className="heroOverlay" />

                <div className="heroContent">
                    <div className="heroLeft">
                        <p className="badge">BSc (Hons) Computing • BCU (UK) Affiliated</p>

                        <h1 className="heroName">{cvData.name}</h1>
                        <p className="heroTitle">{cvData.title}</p>
                        <p className="heroSummary">{cvData.summary}</p>

                        <div className="heroActions">
                            <Link className="btn" to="/projects">View Projects</Link>
                            <Link className="btn btn--ghost" to="/contact">Contact</Link>
                            {/* Optional */}
                            {/* <a className="btn btn--ghost" href="/Resume.pdf" target="_blank" rel="noreferrer">Download Resume</a> */}
                        </div>
                    </div>
                </div>
            </div>

            {/* HIGHLIGHTS (2x2 cards) */}
            <div className="highlightsWrap" style={{ marginTop: 14 }}>
                <h2 className="sectionTitle">Quick Highlights</h2>

                <div className="highlightGrid">
                    {cvData.highlights.map((h, i) => (
                        <div className="highlightCard" key={h}>
                            <div className="highlightIcon">{i + 1}</div>
                            <p className="highlightText">{h}</p>
                        </div>
                    ))}
                </div>

                <div className="metaRow">
                    <div className="metaCard">
                        <span className="metaLabel">Location</span>
                        <span className="metaValue">{cvData.location}</span>
                    </div>

                    <div className="metaCard">
                        <span className="metaLabel">Focus</span>
                        <span className="metaValue">Python • ML • Computer Vision</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
