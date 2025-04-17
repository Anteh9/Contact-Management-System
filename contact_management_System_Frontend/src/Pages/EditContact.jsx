import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './styles/EditContact.css';

export default function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [originalContact, setOriginalContact] = useState(null);
  const [editedContact, setEditedContact] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch contact from backend
  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await fetch(`https://backend-604w.onrender.com/contacts/${id}`);
        if (!res.ok) throw new Error('Failed to fetch contact');
        const data = await res.json();
        setOriginalContact(data);
        setEditedContact(data);
      } catch (err) {
        console.error(err);
        setError('Error fetching contact data');
      }
    };
    fetchContact();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedContact((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`https://backend-604w.onrender.com/contacts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editedContact),
      });

      if (!res.ok) throw new Error('Failed to update contact');
      navigate('/contacts');
    } catch (err) {
      console.error(err);
      setError('Error updating contact');
    } finally {
      setLoading(false);
    }
  };

  if (!originalContact) return <p>Loading contact...</p>;

  return (
    <div className="edit-contact-container">
      <h2 className="title">Edit Contact</h2>
      {error && <div className="notification error">{error}</div>}

      <form onSubmit={handleSubmit} className="form">
        {['companyName', 'companyEmail', 'companyPhone', 'companyAddress'].map((field) => (
          <div className="form-group" key={field}>
            <label htmlFor={field} className="label">
              {field.replace('company', 'Company ')}
            </label>
            <input
              id={field}
              name={field}
              type={field.includes('Email') ? 'email' : 'text'}
              value={editedContact[field] || ''}
              onChange={handleChange}
              className="input"
            />
          </div>
        ))}

        <div className="submit-button-container">
          <button
            type="submit"
            disabled={loading}
            className={`submit-button ${loading ? 'disabled' : ''}`}
          >
            {loading ? 'Updating...' : 'Update Contact'}
          </button>
        </div>
      </form>
    </div>
  );
}
