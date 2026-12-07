function InterestCard() {
    const title = "My Interests";
    const description = "I am a big fan of Valve games, including Team Fortress 2, Half-Life 2, and both the Portal series and Left 4 Dead series. Recently, I've also gotten into their most recent title in development, Deadlock, which is currently in early access.";
    const rating = "★★★★⯨";
    const emoji = "💿";

    return (
        <div className="card">
            <span style={{fontSize:"48px"}}>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <p>Rating: {rating}</p>
        </div>
    );
}

export default InterestCard;