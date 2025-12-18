export default function BillTable({ items, setItems }) {
const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
const gst = subtotal * 0.18;
const total = subtotal + gst;


const removeItem = index => {
setItems(items.filter((_, i) => i !== index));
};


return (
<div className="card">
<table>
<thead>
<tr><th>Item</th><th>Price</th><th>Qty</th><th>Total</th><th>❌</th></tr>
</thead>
<tbody>
{items.map((i, idx) => (
<tr key={idx}>
<td>{i.name}</td>
<td>₹{i.price}</td>
<td>{i.qty}</td>
<td>₹{i.price * i.qty}</td>
<td><button onClick={() => removeItem(idx)}>X</button></td>
</tr>
))}
</tbody>
</table>
<h3>Subtotal: ₹{subtotal}</h3>
<h3>GST (18%): ₹{gst.toFixed(2)}</h3>
<h2>Grand Total: ₹{total.toFixed(2)}</h2>
</div>
);
}