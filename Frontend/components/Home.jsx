import Banner from "./Banner";
import Navbar from "./Navbar";
import './Home.css'
function Home() {
  return (
    <div className="home">
      <Navbar/>
      <Banner />
      <footer className="footer">
        <p>hello</p>
      </footer>
    </div>
  );
}

export default Home;
