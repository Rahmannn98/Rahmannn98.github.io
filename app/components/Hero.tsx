import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="home" aria-labelledby="home-title">
      <div className="home__grid" aria-hidden="true" />

      <div className="home__mark">
        <h1 id="home-title" className="home__title">
          Portfolio
        </h1>
        <Image
          className="home__script"
          src="/product-design.svg"
          alt="Product Design"
          width={512}
          height={168}
          priority
        />
        <span className="home__year" aria-hidden="true">
          2027
        </span>
      </div>
    </section>
  );
}
