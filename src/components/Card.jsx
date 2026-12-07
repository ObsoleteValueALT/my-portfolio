function Card() {
    const title = "Title";
    const description = "A description of some sort of card.";
    const emoji = "✔️";

    return (
        <div className="card">
            <span style={{fontSize:"48px"}}>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default Card;