import React from 'react'

const DropDown = () => {
    const [selectedOption, setSelectedOption] = React.useState('');
    const [data, setData] = React.useState([]);

    const handleChange = (event) => {
        const value = event.target.value;
        setSelectedOption(value);
        setData(currentData => [...currentData , value]);
    }
  return (
    <div>
        <select onChange={handleChange} value={selectedOption}>
          <option value="" disabled>Select an option</option>
          <option value ="volvo">Volvo</option>
            <option value ="saab">Saab</option>
            <option value ="mercedes">Mercedes</option>
            <option value ="audi">Audi</option>
            <option value ="bmw">BMW</option>
        </select>
        <div>
           {data.map((item, index) => (
            <p key={index}>{item}</p>
           ))}
        </div>
    </div>
  )
}

export default DropDown