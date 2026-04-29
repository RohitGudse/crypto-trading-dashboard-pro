import axios from "axios";

const API = axios.create({
  baseURL: "https://api.coingecko.com/api/v3",
});

export const getCoins = () =>
  API.get("/coins/markets?vs_currency=usd");

export const getCoinDetails = (id) =>
  API.get(`/coins/${id}`);

export const getChart = (id) =>
  API.get(`/coins/${id}/market_chart?vs_currency=usd&days=7`);