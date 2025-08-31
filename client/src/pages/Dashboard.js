import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [data, setData] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/auth/dashboard', {
        headers: { Authorization: token }
      });
      setData(res.data.message);
    };
    fetchData();
  }, []);

  return <div>{data}</div>;
};

export default Dashboard;
