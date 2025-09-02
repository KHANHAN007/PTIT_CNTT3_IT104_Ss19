import React from 'react'

const cartItems = [
  { id: 1, name: "Sản phẩm A", price: 100, quantity: 2 },
  { id: 2, name: "Sản phẩm B", price: 200, quantity: 1 },
  { id: 3, name: "Sản phẩm C", price: 150, quantity: 3 },
]
function Ex01() {
  const totalPrice = React.useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems]);
  return (
    <div>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name}
          </li>))}
        <p>Tổng giá trị giỏ hàng: {totalPrice}d</p>
      </ul>
    </div>
  )
}

export default Ex01
