// src/pages/DoshaQuiz.jsx

import {
  useState
} from "react";

import axios from "axios";

import {
  Helmet
} from "react-helmet-async";

import "./doshaQuiz.css";

const vataImg = "/nv/vata-still.webp";
const pittaImg = "/nv/pitta-still.webp";
const kaphaImg = "/nv/kapha-still.webp";

import doshaQuestions from "../data/doshaQuestions";

export default function DoshaQuiz() {

  /*
  =========================================
  STATES
  =========================================
  */

  const [startQuiz, setStartQuiz] =
    useState(false);

  const [showForm, setShowForm] =
    useState(false);

  const [showResult, setShowResult] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [status, setStatus] =
    useState("");

  /*
  =========================================
  ANSWERS
  =========================================
  */

  const [answers, setAnswers] =
    useState({});

  /*
  =========================================
  USER FORM
  =========================================
  */

  const [user, setUser] =
    useState({

      name: "",

      email: "",

      phone: ""

    });

  /*
  =========================================
  HANDLE ANSWER
  =========================================
  */

  const handleAnswer =
    (index, value) => {

      setAnswers({

        ...answers,

        [index]: value

      });

    };

  /*
  =========================================
  CALCULATE DOSHA
  =========================================
  */

  const calculateDosha = () => {

    let vata = 0;

    let pitta = 0;

    let kapha = 0;

    Object.values(answers).forEach((ans) => {

      if (ans === "a") vata++;

      if (ans === "b") pitta++;

      if (ans === "c") kapha++;

    });

    if (
      vata >= pitta &&
      vata >= kapha
    ) {

      return "VATA";

    }

    if (
      pitta >= vata &&
      pitta >= kapha
    ) {

      return "PITTA";

    }

    return "KAPHA";

  };

  const result =
    calculateDosha();

  /*
  =========================================
  RESULT CONTENT
  =========================================
  */

  const resultContent = {

    VATA: {

      image: vataImg,

      title: "VATA",

      short:
        "Creative, energetic, active and sensitive Ayurvedic body type."

    },

    PITTA: {

      image: pittaImg,

      title: "PITTA",

      short:
        "Focused, intelligent, confident and naturally driven personality."

    },

    KAPHA: {

      image: kaphaImg,

      title: "KAPHA",

      short:
        "Calm, grounded, stable and emotionally balanced personality."

    }

  };

  /*
  =========================================
  SUBMIT RESULT
  =========================================
  */

  const handleSubmit =
    async () => {

      if (
        !user.name ||
        !user.email ||
        !user.phone
      ) {

        setStatus(
          "Please fill all fields"
        );

        return;

      }

      setLoading(true);

      setStatus("");

      try {

        const response =
          await axios.post(

            "/api/submit/dosha-submit.php",

            {

              name:
                user.name,

              email:
                user.email,

              phone:
                user.phone,

              result:
                result

            }

          );

        if (
          response.data.success
        ) {

          setShowResult(true);

          setStatus(
            "Result Generated Successfully"
          );

        } else {

          setStatus(

            response.data.message ||
            "Failed To Submit"

          );

        }

      } catch (error) {

        console.error(error);

        setStatus(
          "Server Error"
        );

      } finally {

        setLoading(false);

      }

    };

  return (

    <>

      {/* SEO */}
      <Helmet>

        <title>
          Ayurveda Dosha Quiz | Discover Your Vata, Pitta & Kapha Body Type
        </title>

        <meta
          name="description"
          content="
          Take the Ayurvedic Dosha Quiz by Nadi Vaidya
          and discover your Vata, Pitta or Kapha body constitution.
          "
        />

        <meta
          name="keywords"
          content="
          Ayurveda Dosha Quiz,
          Vata Quiz,
          Pitta Quiz,
          Kapha Quiz,
          Ayurvedic Body Type Test,
          Nadi Pariksha,
          Ayurveda Wellness
          "
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://www.nadivaidya.in/dosha-quiz"
        />

      </Helmet>

      <main className="dosha-page">

        {/* HERO */}
        <section className="dosha-hero nv-root">

          <div className="container">

            <span className="hero-tag">
              Ayurveda • Mind • Body • Balance
            </span>

            <h1>
              Discover Your Ayurvedic Dosha
            </h1>

            <p>
              Take this Ayurveda Dosha Quiz
              and discover whether your
              body constitution is Vata,
              Pitta or Kapha.
            </p>

            {!startQuiz && (

              <button
                className="start-btn nv-btn3d nv-btn3d--amber"
                onClick={() =>
                  setStartQuiz(true)
                }
              >

                Start Dosha Quiz

              </button>

            )}

          </div>

        </section>

        {/* DOSHA INFO — होम पेज जैसे 3D वात-पित्त-कफ (owner, 29 Dec 2026) */}
        {!startQuiz && <DoshaTrio onStart={() => setStartQuiz(true)} />}

        {/* QUIZ */}
        {startQuiz &&
          !showForm &&
          !showResult && (

          <section className="quiz-section">

            <div className="container">

              <div className="quiz-heading">

                <h2>
                  Ayurveda Dosha Quiz Questions
                </h2>

                <p>
                  Select the option that best
                  matches your personality,
                  body type and lifestyle.
                </p>

              </div>

              {doshaQuestions.map(
                (item, index) => (

                  <div
                    className="quiz-card"
                    key={index}
                  >

                    <h3>
                      {index + 1}.
                      {" "}
                      {item.question}
                    </h3>

                    {/* OPTION A */}
                    <label>

                      <input
                        type="radio"
                        name={`q-${index}`}
                        checked={
                          answers[index] === "a"
                        }
                        onChange={() =>
                          handleAnswer(index, "a")
                        }
                      />

                      {item.options.a}

                    </label>

                    {/* OPTION B */}
                    <label>

                      <input
                        type="radio"
                        name={`q-${index}`}
                        checked={
                          answers[index] === "b"
                        }
                        onChange={() =>
                          handleAnswer(index, "b")
                        }
                      />

                      {item.options.b}

                    </label>

                    {/* OPTION C */}
                    <label>

                      <input
                        type="radio"
                        name={`q-${index}`}
                        checked={
                          answers[index] === "c"
                        }
                        onChange={() =>
                          handleAnswer(index, "c")
                        }
                      />

                      {item.options.c}

                    </label>

                  </div>

                )
              )}

              {/* BUTTON */}
              <div className="quiz-result-btn">

                <button
                  onClick={() =>
                    setShowForm(true)
                  }
                >

                  Show My Dosha Result

                </button>

              </div>

            </div>

          </section>

        )}

        {/* FORM */}
        {showForm &&
          !showResult && (

          <section className="result-form-section">

            <div className="container">

              <div className="result-form-box">

                <h2>
                  Get Your Dosha Result
                </h2>

                <p>
                  Enter your details to
                  view your Ayurvedic
                  body constitution result.
                </p>

                {/* NAME */}
                <input
                  type="text"
                  placeholder="Full Name"
                  value={user.name}
                  onChange={(e) =>
                    setUser({

                      ...user,

                      name:
                        e.target.value

                    })
                  }
                />

                {/* EMAIL */}
                <input
                  type="email"
                  placeholder="Email Address"
                  value={user.email}
                  onChange={(e) =>
                    setUser({

                      ...user,

                      email:
                        e.target.value

                    })
                  }
                />

                {/* PHONE */}
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={user.phone}
                  onChange={(e) =>
                    setUser({

                      ...user,

                      phone:
                        e.target.value

                    })
                  }
                />

                {/* BUTTON */}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                >

                  {loading
                    ? "Please Wait..."
                    : "View My Result"}

                </button>

                {/* STATUS */}
                {status && (

                  <div className="quiz-status">

                    {status}

                  </div>

                )}

              </div>

            </div>

          </section>

        )}

        {/* RESULT */}
        {showResult && (

          <section
            className={`
            modern-result-section
            ${result.toLowerCase()}
            `}
          >

            <div className="container">

              <div className="modern-result-header">

                {/* IMAGE */}
                <div className="modern-result-image">

                  <img
                    src={
                      resultContent[result].image
                    }
                    alt={`
                    ${result} Dosha Result
                    `}
                    loading="lazy"
                  />

                </div>

                {/* INFO */}
                <div className="modern-result-info">

                  <span className="result-tag">

                    YOUR AYURVEDIC BODY TYPE

                  </span>

                  <h2>

                    {
                      resultContent[result].title
                    }
                    {" "}
                    DOSHA

                  </h2>

                  <p className="result-short">

                    {
                      resultContent[result].short
                    }

                  </p>

                </div>

              </div>

            </div>

          </section>

        )}

      </main>

    </>

  );

}

/* होम पेज वाले 3D जीव (वात = सर्प, पित्त = मेंढक, कफ = हंस), उभरे हुए 3D कार्ड में */
const TRIO = [
  { k: "vata", hi: "वात", en: "Vata", c: "#8fd0e0", f: "तर्जनी · सर्प जैसी चाल", fe: "Index finger · moves like a snake", t: "गति, श्वास और तंत्रिका से जुड़ा दोष। नाड़ी टेढ़ी-मेढ़ी और चंचल।", te: "Air + Ether. Creative, active and energetic." },
  { k: "pitta", hi: "पित्त", en: "Pitta", c: "#f7b563", f: "मध्यमा · मेंढक जैसी चाल", fe: "Middle finger · jumps like a frog", t: "पाचन, ताप और अग्नि से जुड़ा दोष। नाड़ी तेज़ और उछलती हुई।", te: "Fire + Water. Sharp mind, leadership." },
  { k: "kapha", hi: "कफ", en: "Kapha", c: "#93dca0", f: "अनामिका · हंस जैसी चाल", fe: "Ring finger · glides like a swan", t: "स्थिरता, बल और पोषण से जुड़ा दोष। नाड़ी धीमी और स्थिर।", te: "Earth + Water. Stable, calm and grounded." },
];
function DoshaTrio({ onStart }) {
  return (
    <section className="nv-root dq-trio" style={{ background: "#0a332b", color: "#f4f3e6", padding: "72px 0 84px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }}>
        <h2 style={{ margin: 0, textAlign: "center", fontFamily: "'Rozha One', serif", fontWeight: 400, fontSize: "clamp(34px, 5vw, 60px)", lineHeight: 1.15, color: "#fbfaf3" }}>नाड़ी में तीन शक्तियाँ</h2>
        <p style={{ margin: "10px auto 44px", textAlign: "center", maxWidth: 560, color: "#cfdccb" }}>Three forces in the pulse — जानिए आपकी प्रकृति में कौन-सा दोष प्रमुख है।</p>
        <div className="dq-grid">
          {TRIO.map((d, i) => (
            <article key={d.k} className="dq-card" style={{ "--dq": d.c }}>
              <picture className="nv-bob" style={{ display: "block", animationDelay: `${-2 * i}s` }}>
                <source media="(prefers-reduced-motion: reduce)" srcSet={`/nv/${d.k}-still.webp`} />
                <img src={`/nv/${d.k}.webp`} alt={`${d.en} dosha`} loading="lazy" style={{ display: "block", width: 230, height: 230, margin: "-70px auto 0" }} />
              </picture>
              <h3 style={{ margin: "4px 0 0", fontFamily: "'Rozha One', serif", fontWeight: 400, fontSize: 46, lineHeight: 1.15, color: d.c }}>{d.hi} <span style={{ fontSize: 20, color: "#cfdccb", fontFamily: "Mukta, sans-serif" }}>{d.en} dosha</span></h3>
              <p style={{ margin: "6px 0 2px", fontWeight: 700, color: "#fbfaf3" }}>{d.f}</p>
              <p style={{ margin: "0 0 10px", fontSize: 14, color: "#9fb5a8" }}>{d.fe}</p>
              <p style={{ margin: 0, color: "#cfdccb" }}>{d.t}</p>
              <p style={{ margin: "4px 0 0", fontSize: 14, color: "#9fb5a8" }}>{d.te}</p>
            </article>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 48 }}>
          <button type="button" onClick={onStart} className="nv-btn3d nv-btn3d--amber" style={{ minWidth: 280, border: 0 }}>अपना दोष जानें · Start Dosha Quiz</button>
        </div>
      </div>
    </section>
  );
}
