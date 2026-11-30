import LoopVideo from "./LoopVideo";

const steps = [
  {
    title: "Counted at the counter",
    desc: "Every piece is counted and written into the order book at the front desk before anything gets washed.",
    video: "/media/loop-desk.mp4",
    poster: "/media/desk.jpg",
    alt: "Staff member writing an order into the book at the front desk",
  },
  {
    title: "Bagged and shelved",
    desc: "Each order gets its own numbered bag on the shelf, so your clothes never mix with anyone else's.",
    video: "/media/loop-shelves.mp4",
    poster: "/media/shelves.jpg",
    alt: "Shelves of numbered laundry bags, one per customer",
  },
  {
    title: "Washed in industrial machines",
    desc: "Stainless washer-extractors take heavy loads such as blankets, comforters and jackets.",
    video: "/media/loop-washer.mp4",
    poster: "/media/washer-full.jpg",
    alt: "Stainless steel industrial washing machine running",
  },
  {
    title: "Dried with care",
    desc: "A commercial tumble dryer for everyday loads, and an indoor drying hall for things that should hang.",
    video: "/media/loop-dryer.mp4",
    poster: "/media/dryer.jpg",
    alt: "Commercial tumble dryer with a blue door",
  },
  {
    title: "Steam pressed",
    desc: "Shirts, kurthas, suits and sarees are finished by hand on our steam press table.",
    video: "/media/loop-press.mp4",
    poster: "/media/press.jpg",
    alt: "Staff member pressing a shirt with a steam iron",
  },
  {
    title: "Folded and packed",
    desc: "Folded, stacked and packed, then ready for you to collect or for us to deliver.",
    video: "/media/loop-folding.mp4",
    poster: "/media/folding.jpg",
    alt: "Staff member folding clean clothes into neat stacks",
  },
];

const InsideShop = () => (
  <section className="sec" id="shop">
    <div className="wrap">
      <div className="sec__head">
        <h2>From our counter to your cupboard</h2>
        <p>
          Every order goes through the same six steps in our Baluwakhani shop. These clips were filmed there,
          on an ordinary working morning.
        </p>
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li className="step" key={s.title}>
            <div className="step__media">
              <LoopVideo src={s.video} poster={s.poster} label={s.alt} />
              <span className="step__num" aria-hidden="true">{i + 1}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default InsideShop;
