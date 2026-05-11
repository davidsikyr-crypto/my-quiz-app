import React, { useState, useEffect } from "react";

export default function CreateQuiz({
                                       saveQuiz,
                                       updateQuiz,
                                       editingQuiz,
                                       goToLibrary
                                   }) {
    const [title, setTitle] = useState("");

    const [question, setQuestion] = useState("");

    const [options, setOptions] = useState([
        "",
        "",
        "",
        ""
    ]);

    const [answer, setAnswer] = useState("");

    const [image, setImage] = useState("");

    const [list, setList] = useState([]);

    const [editingQuestionIndex, setEditingQuestionIndex] =
        useState(null);

    useEffect(() => {
        if (editingQuiz) {
            setTitle(editingQuiz.title);
            setList(editingQuiz.questions);
        }
    }, [editingQuiz]);

    const resetForm = () => {
        setQuestion("");

        setOptions(["", "", "", ""]);

        setAnswer("");

        setImage("");

        setEditingQuestionIndex(null);
    };

    const addQuestion = () => {
        if (!question || !answer) return;

        const filteredOptions = options.filter(
            (opt) => opt.trim() !== ""
        );

        if (filteredOptions.length < 2) return;

        const newQ = {
            question,
            options: filteredOptions,
            answer,
            image
        };

        if (editingQuestionIndex !== null) {
            const updated = [...list];

            updated[editingQuestionIndex] = newQ;

            setList(updated);
        } else {
            setList([...list, newQ]);
        }

        resetForm();
    };

    const editQuestion = (index) => {
        const q = list[index];

        setQuestion(q.question);

        setOptions(q.options);

        setAnswer(q.answer);

        setImage(q.image || "");

        setEditingQuestionIndex(index);
    };

    const deleteQuestion = (index) => {
        const updated = list.filter((_, i) => i !== index);

        setList(updated);
    };

    const handleOptionChange = (value, index) => {
        const newOptions = [...options];

        newOptions[index] = value;

        setOptions(newOptions);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onloadend = () => {
            setImage(reader.result);
        };

        reader.readAsDataURL(file);
    };

    const handleSave = () => {
        if (!title || list.length === 0) return;

        const newQuiz = {
            id: editingQuiz ? editingQuiz.id : Date.now(),
            title,
            questions: list
        };

        if (editingQuiz) {
            updateQuiz(newQuiz);
        } else {
            saveQuiz(newQuiz);
        }

        goToLibrary();
    };

    return (
        <div className="card">
            <h1>
                {editingQuiz ? "Upravit Quiz" : "Vytvor Quiz"}
            </h1>

            <input
                placeholder="Nazev quizu"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br />
            <br />

            <input
                placeholder="Otazka"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
            />

            <br />
            <br />


            <div className="image-upload-box">
                <input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                />

                <label
                    htmlFor="imageUpload"
                    className="image-upload-label"
                >
                    Vybrat obrazek
                </label>

                {image ? (
                    <div className="image-preview-wrapper">
                        <img
                            src={image}
                            alt="Nahled"
                            className="preview-image"
                        />

                        <button
                            className="remove-image"
                            onClick={() => setImage("")}
                        >
                            ✕ odebrat
                        </button>
                    </div>
                ) : (
                    <p className="image-hint">
                        Nebyl vybran zadny obrazek
                    </p>
                )}
            </div>

            <br />

            {options.map((opt, i) => (
                <div key={i}>
                    <input
                        placeholder={`Moznost ${i + 1}`}
                        value={opt}
                        onChange={(e) =>
                            handleOptionChange(
                                e.target.value,
                                i
                            )
                        }
                    />
                </div>
            ))}

            <br />

            <input
                placeholder="Spravna odpoved"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
            />

            <br />
            <br />

            <button onClick={addQuestion}>
                {editingQuestionIndex !== null
                    ? "Ulozit otazku"
                    : "Pridat otazku"}
            </button>

            {editingQuestionIndex !== null && (
                <button
                    onClick={resetForm}
                    style={{ marginLeft: "10px" }}
                >
                    Zrusit editaci
                </button>
            )}

            <h3>Pocet otazek: {list.length}</h3>

            {list.map((q, index) => (
                <div
                    key={index}
                    className="question-list-item"
                >
                    <h4>
                        {index + 1}. {q.question}
                    </h4>

                    {q.image && (
                        <img
                            src={q.image}
                            alt="Preview"
                            className="preview-image"
                        />
                    )}

                    <ul>
                        {q.options.map((opt, i) => (
                            <li key={i}>{opt}</li>
                        ))}
                    </ul>

                    <p>
                        <strong>Spravna odpoved:</strong>{" "}
                        {q.answer}
                    </p>

                    <button
                        onClick={() => editQuestion(index)}
                    >
                        Upravit otazku
                    </button>

                    <button
                        className="danger"
                        onClick={() => deleteQuestion(index)}
                        style={{ marginLeft: "10px" }}
                    >
                        Smazat otazku
                    </button>
                </div>
            ))}

            <button onClick={handleSave}>
                {editingQuiz ? "Ulozit zmeny" : "Ulozit quiz"}
            </button>

            <button
                onClick={goToLibrary}
                style={{ marginLeft: "10px" }}
            >
                Zpet
            </button>
        </div>
    );
}