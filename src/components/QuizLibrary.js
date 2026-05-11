import { useState } from "react";

export default function QuizLibrary({
                                        quizzes,
                                        selectQuiz,
                                        goToCreate,
                                        deleteQuiz,
                                        editQuiz
                                    }) {
    const [quizToDelete, setQuizToDelete] = useState(null);

    return (
        <div className="card">
            <h1>Knihovna quizu</h1>

            <button onClick={goToCreate}>
                Novy quiz
            </button>

            {quizzes.length === 0 && (
                <p className="empty">
                    Zatim tu nic neni
                </p>
            )}

            {quizzes.map((q) => (
                <div key={q.id} className="quiz-item">
                    <h3>{q.title}</h3>

                    <div className="quiz-actions">
                        <button onClick={() => selectQuiz(q)}>
                            Spustit
                        </button>

                        <button onClick={() => editQuiz(q)}>
                            Upravit
                        </button>

                        <button
                            className="danger"
                            onClick={() => setQuizToDelete(q)}
                        >
                            Smazat
                        </button>
                    </div>
                </div>
            ))}

            {}
            {quizToDelete && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>Chces opravdu smazat tento quiz ?</h2>

                        <p>"{quizToDelete.title}"</p>

                        <div className="modal-actions">
                            <button
                                className="danger"
                                onClick={() => {
                                    deleteQuiz(quizToDelete.id);
                                    setQuizToDelete(null);
                                }}
                            >
                                Ano
                            </button>

                            <button
                                onClick={() =>
                                    setQuizToDelete(null)
                                }
                            >
                                Zrusit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}