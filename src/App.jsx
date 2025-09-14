import './App.css'
import BlogCardImg from "./assets/blog-card.png";
import RightArrow from "./assets/arrow-right-line.svg";

function App() {
  return (
    <>
      <div className="container">
          <div className="card">
              <div className="card-img-cont">
                <img className="card-img" src={BlogCardImg} alt="blog card image"></img>
              </div>
              <div className="card-info">
                <div className="badge">
                  Interior
                </div>
                <h3 className="card-title">
                  Top 5 Living Room Inspirations
                </h3>
                <p className="card-desc">
                  Curated vibrants colors for your living, make it pop & calm in the same time.
                </p>
                <button className="card-action">
                  Read more
                  <img className="card-action-icon" src={RightArrow}></img>
                </button>
              </div>
          </div>
      </div>
    </>
  )
}

export default App
