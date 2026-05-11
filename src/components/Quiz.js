import React, { useState, useEffect } from "react";
import Question from "./Question";
import CreateQuiz from "./CreateQuiz";
import QuizLibrary from "./QuizLibrary";

function Quiz() {
    const [quizzes, setQuizzes] = useState([]);
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [editingQuiz, setEditingQuiz] = useState(null);

    const [view, setView] = useState("library");

    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    useEffect(() => {
        const saved =
            JSON.parse(localStorage.getItem("quizzes")) || [];
        setQuizzes(saved);
    }, []);

    const saveQuiz = (quiz) => {
        const updated = [...quizzes, quiz];

        setQuizzes(updated);

        localStorage.setItem("quizzes", JSON.stringify(updated));
    };

    const updateQuiz = (updatedQuiz) => {
        const updated = quizzes.map((q) =>
            q.id === updatedQuiz.id ? updatedQuiz : q
        );

        setQuizzes(updated);

        localStorage.setItem("quizzes", JSON.stringify(updated));
    };

    const deleteQuiz = (id) => {
        const updated = quizzes.filter((q) => q.id !== id);

        setQuizzes(updated);

        localStorage.setItem("quizzes", JSON.stringify(updated));
    };

    const handleAnswer = (option) => {
        const isCorrect =
            option === selectedQuiz.questions[current].answer;

        const newScore = isCorrect ? score + 1 : score;

        if (isCorrect) {
            setScore(newScore);
        }

        const next = current + 1;

        if (next < selectedQuiz.questions.length) {
            setCurrent(next);
        } else {
            setShowResult(true);
        }
    };

    if (view === "play" && showResult) {
        const total = selectedQuiz.questions.length;
        const percent = Math.round((score / total) * 100);

        return (
            <div className="card result-card">
                <h1>Vysledek</h1>

                <div className="score-circle">
                    {score} / {total}
                </div>

                <p className="result-text">
                    Uspesnost: {percent}%
                </p>

                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${percent}%` }}
                    />
                </div>

                <div className="result-message">
                    {percent === 100}
                    {percent >= 70 && percent < 100}
                    {percent >= 40 && percent < 70}
                    {percent < 40 }
                </div>

                <button
                    onClick={() => {
                        setView("library");
                        setCurrent(0);
                        setScore(0);
                        setShowResult(false);
                    }}
                >
                    Zpet do knihovny
                </button>
            </div>
        );
    }

    if (view === "create") {
        return (
            <CreateQuiz
                saveQuiz={saveQuiz}
                updateQuiz={updateQuiz}
                editingQuiz={editingQuiz}
                goToLibrary={() => {
                    setView("library");
                    setEditingQuiz(null);
                }}
            />
        );
    }

    if (view === "play") {
        return (
            <div>
                <h1>{selectedQuiz.title}</h1>

                <Question
                    data={selectedQuiz.questions[current]}
                    onAnswer={handleAnswer}
                />
            </div>
        );
    }

    return (
        <QuizLibrary
            quizzes={quizzes}
            selectQuiz={(q) => {
                setSelectedQuiz(q);
                setView("play");
                setCurrent(0);
                setScore(0);
                setShowResult(false);
            }}
            goToCreate={() => {
                setEditingQuiz(null);
                setView("create");
            }}
            deleteQuiz={deleteQuiz}
            editQuiz={(q) => {
                setEditingQuiz(q);
                setView("create");
            }}
        />
    );
}

export default Quiz;