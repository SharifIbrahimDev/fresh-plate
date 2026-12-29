import { Link } from 'react-router-dom';

const highlights = [
  {
    title: 'Fresh Ingredients',
    text: 'Every meal is prepared daily using quality, locally sourced ingredients.',
  },
  {
    title: 'Fast Delivery',
    text: 'Hot food delivered quickly right to your home or office.',
  },
  {
    title: 'Friendly Support',
    text: 'Questions about an order? Our team is always happy to help.',
  },
];

export default function Home() {
  return (
    <section className="container">
      <div className="hero">
        <h1>Simple, Fresh &amp; Delicious Meals</h1>
        <p>
          Welcome to FreshPlate. We prepare tasty, affordable meals every day so
          you can spend less time cooking and more time enjoying great food.
        </p>
        <Link to="/about" className="btn">
          About &amp; Contact Us
        </Link>
      </div>

      <div className="cards">
        {highlights.map((item) => (
          <div className="card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
