import { BrowserRouter, Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage.jsx";

function NotFound() {
  return <main className="not-found"><span className="eyebrow copper">404 / LOST IN THE ORBIT</span><h1>Nothing here,<br /><em>for now.</em></h1><a className="button button-copper" href="/">Return home ↗</a></main>;
}

export default function App() {
  return <BrowserRouter><Routes><Route path="/" element={<Homepage />} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter>;
}
