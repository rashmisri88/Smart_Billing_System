import { useState } from 'react';


export default function AddItem({ items, setItems }) {
const [name, setName] = useState('');
const [price, setPrice] = useState('');
const [qty, setQty] = useState('');


const addItem = () => {
if (!name || !price || !qty) return;


setItems([...items, { name, price: +price, qty: +qty }]);
setName(''); setPrice(''); setQty('');
};


return (
<div className="card">
<input placeholder="Item" value={name} onChange={e => setName(e.target.value)} />
<input placeholder="Price" type="number" value={price} onChange={e => setPrice(e.target.value)} />
<input placeholder="Qty" type="number" value={qty} onChange={e => setQty(e.target.value)} />
<button onClick={addItem}>Add</button>
</div>
);
}