const skills = {
  'WEB DEV': ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'GraphQL', 'Vercel'],
  'ML / AI': ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Hugging Face', 'LangChain', 'MLflow'],
  'Data': ['Pandas', 'NumPy', 'Spark', 'dbt', 'Airflow', 'SQL'],
  'Engineering': ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'AWS', 'GCP'],
  'Visualization': ['Plotly', 'Seaborn', 'D3.js', 'Streamlit', 'Grafana'],
}

export default function AboutSection() {
  return (
    <section id="about" className="py-24 border-t border-accent/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <div>
            <div className="font-mono text-xs text-accent/60 tracking-widest mb-4">01 / ABOUT</div>
            <h2 className="font-display text-4xl md:text-5xl text-paper mb-6">
              Turning raw data<br />into real impact
            </h2>
            <div className="space-y-4 font-body text-paper/50 leading-relaxed">
              <p>
                I'm an AI and Data Science student with a strong foundation in machine learning,
                Python, SQL, and Java. I enjoy building end-to-end projects — from data pipelines
                to deployed web applications — that solve real problems.
              </p>
              <p>
                I've worked on projects like an AI text humanization pipeline, a UPI merchant
                transaction display concept, and full-stack web apps using Flask and React.
                I'm actively sharpening my skills in FastAPI, JavaScript, and ML deployment
                to build a portfolio that goes beyond the classroom.
              </p>
              <p>
                I believe good AI engineering isn't just about models — it's about building
                things that are practical, deployable, and actually useful. I'm looking for
                opportunities where I can grow fast and contribute meaningfully.
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer"
                className="font-mono text-xs text-accent hover:text-accent/70 transition-colors border-b border-accent/30">
                GitHub ↗
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                className="font-mono text-xs text-accent hover:text-accent/70 transition-colors border-b border-accent/30">
                LinkedIn ↗
              </a>
              {/* <a href="https://scholar.google.com" target="_blank" rel="noreferrer"
                className="font-mono text-xs text-accent hover:text-accent/70 transition-colors border-b border-accent/30">
                Scholar ↗
              </a> */}
            </div>
          </div>

          {/* Right: skills */}
          <div className="space-y-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <div className="font-mono text-xs text-paper/30 tracking-widest mb-3">{category}</div>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
