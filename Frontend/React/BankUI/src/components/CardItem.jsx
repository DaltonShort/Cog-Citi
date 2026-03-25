const CardItem = ({ title, children }) => (
  <article className="card">
    <h3>{title}</h3>
    {children}
  </article>
);

export default CardItem;
