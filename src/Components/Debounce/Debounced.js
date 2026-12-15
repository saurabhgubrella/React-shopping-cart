import React,{useEffect , useState} from 'react'
import './Debounced.css';

const Debounced = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data));
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const normalizedSearchTerm = debouncedSearchTerm.trim().toLowerCase();
  const filteredUsers = users.filter(user => {
    const { street, suite, city, zipcode, geo } = user.address;
    const searchableText = [
      user.id,
      user.name,
      user.username,
      user.email,
      street,
      suite,
      city,
      zipcode,
      geo.lat,
      geo.lng,
    ].join(' ').toLowerCase();

    return searchableText.includes(normalizedSearchTerm);
  });

  return (
    <section className="users-panel">
      <header className="users-panel-header">
        <div>
          <h2>Users</h2>
          <p>Complete user and address details</p>
        </div>
        <span className="users-count">
          {filteredUsers.length} of {users.length} users
        </span>
      </header>
      <div className="users-search">
        <label className="users-search-label" htmlFor="user-search">
          Search users
        </label>
        <input
          id="user-search"
          type="search"
          value={searchTerm}
          onChange={event => setSearchTerm(event.target.value)}
          placeholder="Search by name, email, username, or address..."
        />
      </div>
      <ul className="users-list">
        {filteredUsers.map(user => {
          const { street, suite, city, zipcode, geo } = user.address;

          return (
            <li className="user-card" key={user.id}>
              <div className="user-card-heading">
                <h3 className="user-name">{user.name}</h3>
                <span className="user-id">ID {user.id}</span>
              </div>
              <dl className="user-details">
                <div className="user-detail">
                  <dt>Username</dt>
                  <dd>{user.username}</dd>
                </div>
                <div className="user-detail">
                  <dt>Email</dt>
                  <dd>{user.email}</dd>
                </div>
                <div className="user-detail">
                  <dt>Street</dt>
                  <dd>{street}</dd>
                </div>
                <div className="user-detail">
                  <dt>Suite</dt>
                  <dd>{suite}</dd>
                </div>
                <div className="user-detail">
                  <dt>City</dt>
                  <dd>{city}</dd>
                </div>
                <div className="user-detail">
                  <dt>ZIP code</dt>
                  <dd>{zipcode}</dd>
                </div>
                <div className="user-detail">
                  <dt>Latitude</dt>
                  <dd>{geo.lat}</dd>
                </div>
                <div className="user-detail">
                  <dt>Longitude</dt>
                  <dd>{geo.lng}</dd>
                </div>
              </dl>
            </li>
          );
        })}
        {filteredUsers.length === 0 && (
          <li className="users-empty">
            {users.length === 0
              ? 'Loading users...'
              : 'No users match your search.'}
          </li>
        )}
      </ul>
    </section>
  )
}

export default Debounced