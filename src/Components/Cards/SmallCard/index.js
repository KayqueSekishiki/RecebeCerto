import "./styles.css";

export const SmallCard = ({ type, image, title, value }) => {
  return (
    <div className={`small-card card-${type}`}>
      <img src={image} alt={title} />
      <div className="small-card-info">
        <span className="title">{title}</span>
        <span className="value">R$ {parseInt(value).toFixed(2)}</span>
      </div>
    </div>
  );
};
