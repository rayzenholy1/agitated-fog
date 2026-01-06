import React from "react";
import "./styles.css";
const Article = ({ data, styles, layout }) => {
  const { title, author, text, date, imageUrl } = data;
  const { titleColor, contentColor, fontFamily, fontSize, backgroundColor } =
    styles;
  const { imagePosition, titleAlignment } = layout;

  const contentDirection = imagePosition === "right" ? "row-reverse" : "row";

  return (
    <article
      className="article-card"
      style={{ backgroundColor: backgroundColor, fontFamily: fontFamily }}
    >
      <h2
        style={{
          color: titleColor,
          textAlign: titleAlignment,
        }}
      >
        {title}
      </h2>

      <div className="article-body" style={{ flexDirection: contentDirection }}>
        {imageUrl && (
          <div className="image-container">
            <img src={imageUrl} alt={title} className="article-image" />
          </div>
        )}

        <div
          className="text-content"
          style={{ color: contentColor, fontSize: fontSize }}
        >
          <p className="main-text">{text}</p>

          <div className="meta-data">
            <span>Автор: {author}</span>
            <br />
            <small>Опубліковано: {date}</small>
          </div>
        </div>
      </div>
    </article>
  );
};

export default function App() {
  const articleData1 = {
    title: "React: Сила Компонентів",
    author: "Дима Програміст",
    text: "React дозволяє розбивати інтерфейс на незалежні частини...",
    date: "06.01.2026",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
  };

  const articleStyles1 = {
    titleColor: "#61dafb",
    contentColor: "#ffffff",
    fontFamily: "Arial, sans-serif",
    fontSize: "16px",
    backgroundColor: "#282c34",
  };

  const articleLayout1 = {
    imagePosition: "left",
    titleAlignment: "center",
  };

  const articleData2 = {
    title: "Чому важливі стилі?",
    author: "Марія Дизайнер",
    text: "Правильне оформлення покращує сприйняття інформації користувачем.",
    date: "05.01.2026",
    imageUrl: "",
  };

  const articleStyles2 = {
    titleColor: "#333",
    contentColor: "#555",
    fontFamily: "'Georgia', serif",
    fontSize: "18px",
    backgroundColor: "#f4f4f4",
  };

  const articleLayout2 = {
    imagePosition: "right",
    titleAlignment: "left",
  };

  return (
    <div className="App">
      <h1>Модуль 7. Домашнє завдання</h1>

      <Article
        data={articleData1}
        styles={articleStyles1}
        layout={articleLayout1}
      />

      <hr />

      <Article
        data={articleData2}
        styles={articleStyles2}
        layout={articleLayout2}
      />
    </div>
  );
}
