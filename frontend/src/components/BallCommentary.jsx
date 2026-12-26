function BallCommentary({ balls }) {
    return (
        <section className="commentary-section">
            <h2>🏏 Ball-by-Ball Commentary</h2>

            {balls.length === 0 ? (
                <p>No deliveries yet.</p>
            ) : (
                <div className="commentary-list">
                    {[...balls].reverse().map((ball) => (
                        <div className="commentary-card" key={ball._id}>
                            <div className="ball-number">
                                {ball.over}.{ball.ball}
                            </div>

                            <div className="commentary-details">
                                <strong>
                                    {ball.batter} vs {ball.bowler}
                                </strong>

                                <p>{ball.commentary}</p>

                                <span>
                                    Runs: {ball.runs + ball.extras}
                                    {ball.wicket ? " | WICKET" : ""}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default BallCommentary;