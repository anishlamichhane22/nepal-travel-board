// DestinationCard.jsx — one destination card on the board.
// "props" is the data passed in from App.jsx, e.g.
//   <DestinationCard name="Pokhara" region="Gandaki" emoji="🪂"
//                    gradient="linear-gradient(...)" image="https://..."
//                    description="..." url="https://..." />

const DestinationCard = (props) => {
  return (
    <div className="card">
      {/* Cover area: the gradient + emoji always sit underneath. The photo is
          layered on top and fills the area. If the photo fails to load, we
          hide it (onError) so the gradient + emoji show instead — that way a
          card is never left with a broken-image icon. */}
      <div className="card-cover" style={{ background: props.gradient }}>
        <span className="card-emoji">{props.emoji}</span>
        {props.image && (
          <img
            className="card-img"
            src={props.image}
            alt={props.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>

      <div className="card-body">
        {/* Pill showing which region of Nepal the destination is in. */}
        <span className="card-region">{props.region}</span>

        <h2 className="card-title">{props.name}</h2>
        <p className="card-description">{props.description}</p>

        {/* Link to learn more (opens in a new tab). */}
        <a
          className="card-link"
          href={props.url}
          target="_blank"
          rel="noreferrer"
        >
          Learn more →
        </a>
      </div>
    </div>
  );
};

export default DestinationCard;
