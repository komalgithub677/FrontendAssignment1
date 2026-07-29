import "./App.css";

interface Category {
  icon: string;
  title: string;
  text: string;
}

interface Discipline {
  icon: string;
  title: string;
}

interface Benefit {
  icon: string;
  title: string;
  text: string;
}

const categories: Category[] = [
  {
    icon: "◉",
    title: "MINI MAKERS",
    text: "Where Creativity Meets Logic.",
  },
  {
    icon: "💡",
    title: "JUNIOR INNOVATORS",
    text: "Engineering & Strategy Fundamentals.",
  },
  {
    icon: "⚙️",
    title: "YOUNG ENGINEERS",
    text: "Advanced Wireless & Autonomous Control.",
  },
  {
    icon: "🤖",
    title: "ROBO MINDS",
    text: "Elite Professional Sports & Robotics.",
  },
];

const disciplines: Discipline[] = [
  {
    icon: "🏎️",
    title: "Robo Race",
  },
  {
    icon: "🤖",
    title: "Line Follower",
  },
  {
    icon: "🏁",
    title: "RC Racing",
  },
  {
    icon: "🚁",
    title: "FPV Drone Racing & Aeromodelling",
  },
  {
    icon: "🏒",
    title: "Robo Hockey",
  },
  {
    icon: "⚔️",
    title: "Combat Robotics",
  },
];

const benefits: Benefit[] = [
  {
    icon: "🏅",
    title: "NATIONAL RECOGNITION",
    text: "Benchmark your skills on India's official robotics leaderboard.",
  },
  {
    icon: "⚖️",
    title: "FAIR JUDGING",
    text: "Compete with confidence under standardized, expert-led evaluation.",
  },
  {
    icon: "💼",
    title: "CAREER OPS",
    text: "Bridge the gap between arena victories and top-tier tech placements.",
  },
  {
    icon: "⚡",
    title: "HIGH - ENERGY ECO",
    text: "Join a nationwide community of elite innovators and robotics athletes.",
  },
];

function App() {
  return (
    <div className="website">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">

        <div className="logo">
          ⚡ <span>BOT</span>LEAGUE
        </div>

        <nav>
          <a href="#events">Events</a>
          <a href="#programs">Programs</a>
          <a href="#community">Community</a>
          <a href="#ranks">Ranks</a>
        </nav>

        <div className="navButtons">

          <button className="loginBtn">
            LOGIN
          </button>

          <button>
            REGISTER NOW
          </button>

        </div>

      </header>

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="live">
          🔴 LIVE : Episode 14 - Bengaluru Regionals
          <strong> WATCH LIVE</strong>
        </div>

        <div className="heroContent">

          <h1>
            INDIA'S ULTIMATE
            <br />
            ROBOTICS ARENA
          </h1>

          <p>
            Build.Compete.Rank.The National
            <br />
            Ecosystem for Robotics Arena
          </p>

          <div className="heroButtons">

            <button>
              CREATE ACCOUNT
            </button>

            <button className="exploreBtn">
              EXPLORE EVENTS
            </button>

          </div>

        </div>

        <div className="heroRobots">
          🤖 ⚔️ 🤖
        </div>

      </section>

      {/* ================= EVENTS ================= */}

      <section
        id="events"
        className="section"
      >

        <h2>
          COMPETITIONS & EVENTS
        </h2>

        <div className="eventsGrid">

          {/* LIVE */}

          <div>

            <h3>LIVE NOW</h3>

            <div className="eventCard liveCard">

              <strong>
                Bengaluru Regionals
              </strong>

              <small>
                Lorem Ipsum
              </small>

              <div className="bracket">

                <div>▰ ─────┐</div>

                <div>
                  ▰ ─────┤── ▰
                </div>

                <div>
                  ▰ ─────┤
                </div>

                <div>
                  ▰ ─────┘── ▰
                </div>

              </div>

            </div>

          </div>

          {/* UPCOMING */}

          <div>

            <h3 className="whiteTitle">
              UPCOMING
            </h3>

            <EventCard city="Mumbai" />

            <EventCard city="Delhi" />

          </div>

          {/* RESULTS */}

          <div>

            <h3 className="whiteTitle">
              PAST RESULTS
            </h3>

            <div className="eventCard resultsCard">

              <Result />

              <Result />

              <Result />

            </div>

          </div>

        </div>

      </section>

      {/* ================= JOURNEY ================= */}

      <section className="journey">

        <p className="redText">
          USER JOURNEY
        </p>

        <h2>
          YOUR PATH TO THE LEAGUE
        </h2>

        <p className="grayText">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>

        <div className="steps">

          <Step
            icon="🛠️"
            number="1"
            text="BUILD YOUR TEAM"
          />

          <Step
            icon="🏛️"
            number="2"
            text="COMPETE ACROSS INDIA"
          />

          <Step
            icon="🏆"
            number="3"
            text="EARN NATIONAL RANKING & VALUE"
          />

          <Step
            icon="👥"
            number="4"
            text="JOIN THE LEAGUE"
          />

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section
        className="section"
        id="programs"
      >

        <h2>
          WHAT IS BOTLEAGUE?
        </h2>

        <div className="features">

          <Feature
            number="1."
            title="STRUCTURED EVENTS"
            text="From one-off events to a year-round competitive season."
          />

          <Feature
            number="2."
            title="DIGITAL IDENTITY"
            text="Your professional robotics legacy, tracked and verified."
          />

          <Feature
            number="3."
            title="NATIONAL RANKING"
            text="Benchmark your skills against the best engineers in India."
          />

          <Feature
            number="4."
            title="CAREER PATHWAY"
            text="Turning arena victories into real-world industry opportunities."
          />

        </div>

        {/* ================= CATEGORIES ================= */}

        <h2 className="categoriesHeading">
          CATEGORIES
        </h2>

        <div className="categories">

          {categories.map(
            (
              category: Category,
              index: number
            ) => (

              <div
                key={category.title}
                className={
                  index === 0
                    ? "categoryCard selectedCategory"
                    : "categoryCard"
                }
              >

                <div className="categoryIcon">
                  {category.icon}
                </div>

                <h3>
                  {category.title}
                </h3>

                <p>
                  {category.text}
                </p>

                <a href="#events">
                  LEARN MORE →
                </a>

              </div>

            )
          )}

        </div>

      </section>

      {/* ================= SPORTS ================= */}

      <section className="sports">

        <p className="redText">
          SPORTS
        </p>

        <h2>
          COMPETITION DISCIPLINES
        </h2>

        <div className="disciplineGrid">

          {disciplines.map(
            (item: Discipline) => (

              <div
                className="disciplineCard"
                key={item.title}
              >

                <div className="disciplineImage">
                  {item.icon}
                </div>

                <strong>
                  {item.title}
                </strong>

              </div>

            )
          )}

        </div>

      </section>

      {/* ================= ADVANTAGES ================= */}

      <section className="section advantages">

        <div>

          <p className="redText">
            WHY REGISTER ?
          </p>

          <h2>
            THE LEAGUE ADVANTAGE
          </h2>

          {benefits.map(
            (benefit: Benefit) => (

              <div
                className="benefit"
                key={benefit.title}
              >

                <div className="benefitIcon">
                  {benefit.icon}
                </div>

                <div>

                  <strong>
                    {benefit.title}
                  </strong>

                  <p>
                    {benefit.text}
                  </p>

                </div>

              </div>

            )
          )}

        </div>

        <Leaderboard />

      </section>

      {/* ================= ECOSYSTEM ================= */}

      <section
        id="community"
        className="ecosystem"
      >

        <h2>
          JOIN THE ECOSYSTEM
        </h2>

        <div className="signupGrid">

          <Signup title="BECOME IN JUDGE" />

          <Signup title="VOLUNTEER" />

          <Signup title="COMMUNITY MEMBER" />

        </div>

        {/* ================= SPONSORS ================= */}

        <h3 className="sponsorHeading">
          SPONSORS
        </h3>

        <div className="sponsors">

          <span>
            ◉ NIT DELHI
          </span>

          <span>
            🤖 INDIAN BIT
          </span>

          <span>
            ◉ NIT SILCHAR
          </span>

          <span>
            ⚙️ ROBO COMPANY
          </span>

          <span>
            ⚙️ IIT BOMBAY
          </span>

          <span>
            🤖 ROBO COMPANY
          </span>

        </div>

        {/* ================= FOOTER ================= */}

        <footer>

          <div>

            <strong>
              QUICK LINKS
            </strong>

            <div className="quickLinks">

              <div>

                <a href="#events">
                  The Arena
                </a>

                <a href="#events">
                  Episodes
                </a>

                <a href="#ranks">
                  National Rankings
                </a>

                <a href="#programs">
                  Programs
                </a>

                <a href="#">
                  Rulebooks
                </a>

              </div>

              <div>

                <a href="#community">
                  Join the Team
                </a>

                <a href="#">
                  Sponsorships
                </a>

                <a href="#">
                  Help Center
                </a>

                <a href="#">
                  Contact Us
                </a>

                <a href="#">
                  Legal
                </a>

              </div>

            </div>

          </div>

          <div>

            <strong>
              SOCIAL MEDIA
            </strong>

            <div className="social">

              <span>▶</span>

              <span>◎</span>

              <span>●</span>

              <span>𝕏</span>

            </div>

          </div>

        </footer>

      </section>

    </div>
  );
}

/* ================= EVENT ================= */

interface EventCardProps {
  city: string;
}

function EventCard({
  city,
}: EventCardProps) {

  return (

    <div className="eventCard upcomingCard">

      <strong>
        Event in {city}
      </strong>

      <div className="eventInfo">

        <span>
          Date
          <br />
          11/11/25
        </span>

        <span>
          Location
          <br />
          BKC
        </span>

        <span>
          Category
          <br />
          Lorem
        </span>

      </div>

      <button>
        REGISTER
      </button>

    </div>

  );
}

/* ================= RESULT ================= */

function Result() {

  return (

    <div className="result">

      <strong>
        Bengaluru Regionals
      </strong>

      <small>
        Lorem Ipsum
      </small>

    </div>

  );
}

/* ================= STEP ================= */

interface StepProps {
  icon: string;
  number: string;
  text: string;
}

function Step({
  icon,
  number,
  text,
}: StepProps) {

  return (

    <div className="step">

      <div className="stepIcon">
        <span>
          {icon}
        </span>
      </div>

      <span>
        STEP {number}
      </span>

      <strong>
        {text}
      </strong>

    </div>

  );
}

/* ================= FEATURE ================= */

interface FeatureProps {
  number: string;
  title: string;
  text: string;
}

function Feature({
  number,
  title,
  text,
}: FeatureProps) {

  return (

    <div className="feature">

      <span>
        {number}
      </span>

      <strong>
        {title}
      </strong>

      <p>
        "{text}"
      </p>

    </div>

  );
}

/* ================= SIGNUP ================= */

interface SignupProps {
  title: string;
}

function Signup({
  title,
}: SignupProps) {

  return (

    <div className="signupCard">

      <strong>
        {title}
      </strong>

      <input
        type="text"
        placeholder="Name"
      />

      <input
        type="text"
        placeholder="Location"
      />

      <input
        type="text"
        placeholder="Enroll"
      />

      <button>
        SIGN UP
      </button>

    </div>

  );
}

/* ================= LEADERBOARD ================= */

function Leaderboard() {

  const players: number[] = [
    1, 2, 3, 4,
    5, 6, 7, 8,
  ];

  return (

    <div
      className="leaderboard"
      id="ranks"
    >

      <h3>
        LEADERBOARD
      </h3>

      <div className="winner">

        <div>
          🏆
        </div>

        <strong>
          Player Name
        </strong>

        <b>
          5108754
        </b>

      </div>

      {players.map(
        (rank: number) => (

          <div
            className="rank"
            key={rank}
          >

            <span>
              0{rank}
            </span>

            <span>
              Player Name
            </span>

            <span>
              {22000 - rank * 1000}
            </span>

          </div>

        )
      )}

    </div>

  );
}

export default App;