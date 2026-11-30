
function Guides() {
  return (
    <main className="section">
      <div className="section-heading">
        <span className="eyebrow">LEARN AS YOU GROW</span>
        <h2>Gardening Guides</h2>
        <p>Simple guidance for your gardening journey.</p>
      </div>

      <div className="category-grid">
        <article className="category-card">
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700"
            alt="Indoor plants"
          />
          <div>
            <span>BEGINNER GUIDE</span>
            <h3>Starting an indoor garden</h3>
          </div>
        </article>

        <article className="category-card">
          <img
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700"
            alt="Vegetable garden"
          />
          <div>
            <span>KITCHEN GARDEN</span>
            <h3>Growing vegetables at home</h3>
          </div>
        </article>

        <article className="category-card">
          <img
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=700"
            alt="Plant care"
          />
          <div>
            <span>PLANT CARE</span>
            <h3>Understanding your growing media</h3>
          </div>
        </article>
      </div>
    </main>
  )
}

export default Guides
