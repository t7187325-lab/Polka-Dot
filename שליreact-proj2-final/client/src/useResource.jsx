import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";
import { useNavigate } from "react-router-dom";

export default function useResource({ resource, initialFilter, additionalParams = "", filterByUserId = true, requireAuth = true }) {
  const { user: currentUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (requireAuth && !currentUser) {
      navigate("/login", { replace: true });
    }
  }, [currentUser, navigate, requireAuth]);

  const baseUrl = `http://localhost:3000/${resource}`;
  const queryParams = filterByUserId && currentUser ? `?userId=${currentUser.id}` : '?';
  const url = `${baseUrl}${queryParams}${additionalParams}`;

  useEffect(() => {
    if (!url) return;
    setData([]);
    axios.get(url)
      .then(res => {
        const result = initialFilter
          ? res.data.filter(initialFilter)
          : res.data;

        setData(result)
        setError("");
      })
      .catch(() => setError("Server error"));
  }, [url]);

  const add = async item => {
    if (!url) return;
    const res = await axios.post(url, item);
    setData(prev => [...prev, res.data]);
    return res.data;
  };

  const update = async (id, body) => {
    if (!url) return;
    const res = await axios.patch(`${url.split('?')[0]}/${id}`, body);
    setData(prev => prev.map(i => (i.id === id ? { ...i, ...res.data } : i)));
    return res.data;
  };

  const remove = async id => {
    if (!url) return;
    await axios.delete(`${url.split('?')[0]}/${id}`);
    setData(prev => prev.filter(i => i.id !== id));
    return id;
  };

  return { data, setData, add, update, remove, error };
}
