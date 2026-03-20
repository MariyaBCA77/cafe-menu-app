
function placeOrder() {
  const orderData = {
    item: "Coffee",
    quantity: 1
  };

  fetch('http://localhost:3000/order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(orderData)
  })
  .then(res => res.text())
  .then(data => {
    alert(data); // shows response
  })
  .catch(err => console.log(err));
}