function UserCard({ name, age, avatar }){
      const cardStyle = {
        width: "180px",
        padding: "15px",
        border: "1px solid rgba(215, 215, 215, 1)",
        borderRadius: "10px",
        textAlign: "center",
    };

    const imgStyle = {
        width: "100px",
        marginBottom: "10px",
    };

    return (
        <div style={cardStyle}>
        <img src={avatar} alt={name} style={imgStyle} />
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Age:</strong> {age}</p>
        </div>
    );
}

export default UserCard;

// UserCard - функциональный компонент, который отображает одного пользователя.
// Props: name (строка) аде (число) avatar (картинка). Используйте inline-стили для оформления карточки.
