export default function Footer({text}){
    return <footer className="footer">{text}</footer>;
}


// Footer - функциональный компонент, который принимает props,
// text и отображает футер. Подключает CSS или inline-стиль.
// Aрр - главный компонент, который композитно рендерит:
// Header UserList → Footer.
// Передаёт рrорѕ в Header и Footer.