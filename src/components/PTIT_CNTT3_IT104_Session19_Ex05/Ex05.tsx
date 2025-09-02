import React from 'react'

const Quotes = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
]
function Ex05() {
    const [quote, setQuote] = React.useState(Quotes[0]);
  return (
    <div>
      <p>{quote}</p>
      <button onClick={() => {
        const randomIndex = Math.floor(Math.random() * Quotes.length);
        setQuote(Quotes[randomIndex]);
      }}>Thay đổi câu nói</button>
    </div>
  )
}

export default Ex05
