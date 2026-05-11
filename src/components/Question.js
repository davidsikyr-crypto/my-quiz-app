export default function Question({ data, onAnswer }) {
    return (
        <div className="card">
            <h2>{data.question}</h2>

            {data.image && (
                <img
                    src={data.image}
                    alt="Question"
                    className="question-image"
                />
            )}

            <div className="options">
                {data.options
                    .filter((opt) => opt.trim() !== "")
                    .map((opt, i) => (
                        <button
                            key={i}
                            onClick={() => onAnswer(opt)}
                        >
                            {opt}
                        </button>
                    ))}
            </div>
        </div>
    );
}