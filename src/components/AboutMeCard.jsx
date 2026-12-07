function AboutMeCard() {
    const title = "About Me";
    const description = "I am a senior at Oakland Technical High School in the Computer Science Academy.";
    const fact = "I started programming (roughly) when I was 8 years old!";
    const emoji = "💻";

    return (
        <div className="card">
            <span style={{fontSize:"48px"}}>{emoji}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <p>Fun Fact: {fact}</p>
        </div>
    );
}

export default AboutMeCard;