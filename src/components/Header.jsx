function Header({ title }) {
  return (
    <header className="header">
      <h1>{title}</h1>
    </header>
  );
}

export default Header;



// Header - функциональный компонент. Принимает props: title (текст заголовка). Подключает стиль из CSS.
