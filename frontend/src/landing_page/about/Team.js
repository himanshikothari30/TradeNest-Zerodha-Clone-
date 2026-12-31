import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
         <img
  src="/media/images/himanshi.png.jpeg"
  alt="Himanshi Kothari"
  style={{ borderRadius: "100%", width: "50%" }}
/>
          <h4 className="mt-5">Himanshi Kothari</h4>
          <h6>Co-Founder, CTO</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Himanshi is a passionate Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. She enjoys exploring new technologies, building web applications, and solving real-world problems through technology.
          </p>
          <p>
            She is continuously learning and developing her skills in frontend development, backend development, and data structures and algorithms.


          </p>
          <p>She believes in learning by building, collaborating with others, and turning innovative ideas into meaningful projects.

            When she's not coding, she enjoys exploring new ideas and learning something new.
          </p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;