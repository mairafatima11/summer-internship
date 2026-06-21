function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {year} Frontend Fundamentals. Built with React + Vite.</p>
    </footer>
  );
}

export default Footer;
