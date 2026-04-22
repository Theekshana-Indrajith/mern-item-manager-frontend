import { useEffect, useState } from 'react';
import { getItems, addItem } from './api';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: '' });

  const fetchItems = async () => {
    const res = await getItems();
    setItems(res.data);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addItem(formData);
    fetchItems();
    setFormData({ name: '', description: '', price: '' });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Item Manager</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <input placeholder="Desc" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        <input placeholder="Price" type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
        <button type="submit">Add Item</button>
      </form>
      <ul>
        {items.map(item => (
          <li key={item._id}>{item.name} - ${item.price}</li>
        ))}
      </ul>
    </div>
  );
}
export default App;