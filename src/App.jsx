import "./App.css";

export default function App() {
  return (
    <div className="wrapper">

      {/* HEADER */}
      <div className="header">
        <h1>Fathima Ruhi</h1>
        <p>Aspiring Full-Stack Developer</p>
      </div>

      {/* ABOUT SECTION */}
      <div className="section">
        <h2>About Me</h2>
        <p>
          Hi, my name is Fathima Ruhi. I am passionate about technology and web
          development. I enjoy learning new programming concepts and applying
          them in real projects. I am currently studying B.Tech in Computer
          Science & Information Technology and working on improving my skills in
          React and modern web tools. My goal is to become a confident and
          skilled full-stack developer.
        </p>
      </div>

      {/* HOBBIES */}
      <div className="section">
        <h2>Hobbies & Interests</h2>
        <ul>
          <li>
            <strong>Reading:</strong> I enjoy reading tech blogs and sci-fi books that expand my creativity.
          </li>
          <li>
            <strong>Gaming:</strong> I like playing strategy and adventure games that help me think critically.
          </li>
          <li>
            <strong>Music:</strong> Listening to calm music helps me relax and stay focused while studying.
          </li>
        </ul>
      </div>

      {/* SKILLS */}
      <div className="section">
        <h2>Skills</h2>
        <div className="skills">
          <span>JavaScript</span>
          <span>C++</span>
          <span>HTML & CSS</span>
          <span>Teamwork</span>
          <span>Communication</span>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        © 2025 Fathima Ruhi
      </div>

    </div>
  );
}
