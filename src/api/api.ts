import axios from "axios";

export const API_HOST =
  "http://k8s-flocores-flocores-5b11a9b2c5-fa4d464bdd057a5e.elb.us-east-1.amazonaws.com";

export const api = axios.create({
  baseURL: API_HOST,
  headers: {
    "Content-Type": "application/json",
  },
});
