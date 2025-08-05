import { useState } from "react";
import { motion } from "framer-motion";

export default function QATrainingSite() {
  const [search, setSearch] = useState("");
  const [username, setUsername] = useState("Студент");
  const [testResult, setTestResult] = useState(null);
  const [progress, setProgress] = useState(40);

  const lessons = [
    { title: "Основы QA", description: "Теория тестирования, виды тестов, методологии.", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { title: "Практика баг-репортов", description: "Как правильно оформлять баг-репорты на примерах.", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { title: "Автоматизация тестирования", description: "Введение в автотесты с использованием Selenium.", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { title: "Mock-интервью", description: "Практика прохождения технического интервью по QA.", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
  ];

  const testQuestions = [
    { question: "Что такое баг-репорт?", options: ["Документ, описывающий найденную ошибку", "Автоматизированный тест", "Отчет о производительности"], correct: 0 },
    { question: "Какой инструмент используется для автоматизации тестов?", options: ["Photoshop", "Selenium", "Excel"], correct: 1 }
  ];

  const handleTestSubmit = (answers) => {
    const score = answers.reduce((acc, answer, idx) => answer === testQuestions[idx].correct ? acc + 1 : acc, 0);
    setTestResult(`Ваш результат: ${score} из ${testQuestions.length}`);
    setProgress(100);
  };

  const filteredLessons = lessons.filter(lesson => lesson.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Добро пожаловать, {username}!</h1>
      <p>Полный профессиональный курс обучения QA (тестировщика ПО)</p>
      <p>Прогресс обучения: {progress}%</p>
      <input placeholder="Поиск по урокам..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '20px' }} />
      <div>
        {filteredLessons.map((lesson, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.02 }} style={{ marginBottom: '20px', padding: '20px', background: '#fff', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <h2>{lesson.title}</h2>
            <p>{lesson.description}</p>
            <iframe width="100%" height="315" src={lesson.videoUrl} frameBorder="0" allowFullScreen></iframe>
          </motion.div>
        ))}
      </div>
    </div>
  );
}