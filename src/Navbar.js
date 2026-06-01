const Navbar = () => {
    
    return (
        <nav className="na-bar">
            <div className="header">
                <h2>blog</h2>
            </div>

            <div className="links">
                <a href="/">home</a>
                <a href="/create-blog">new blog</a>
            </div>
        </nav>
    );
}

export default Navbar;