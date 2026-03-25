import CardItem from './CardItem';

const CardList = ({ items, renderItem }) => (
  <div className="card-list">
    {items.map((item) => (
      <CardItem key={item.id} title={item.title || item.name || item.description}>
        {renderItem(item)}
      </CardItem>
    ))}
  </div>
);

export default CardList;
